import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'

// ---------------------------------------------------------------------------
// Mock API (dev / preview only) for the "Select From API" demo.
// GET /mock-api/select-options?search=&limit=20&offset=0   → matching items (offset = next page)
// GET /mock-api/select-options?id=1,3             → only those ids
// Response: [{ id, name, description, data }]
// ---------------------------------------------------------------------------
const mockSelectOptions = [
    { id: 1, name: "Tata Salt", description: "1 kg pack", data: { price: 28, unit: "kg", stock: 120, category: "Grocery" } },
    { id: 2, name: "Aashirvaad Atta", description: "5 kg bag", data: { price: 265, unit: "kg", stock: 45, category: "Grocery" } },
    { id: 3, name: "Fortune Sunflower Oil", description: "1 litre pouch", data: { price: 155, unit: "litre", stock: 80, category: "Grocery" } },
    { id: 4, name: "Amul Butter", description: "500 g pack", data: { price: 285, unit: "g", stock: 30, category: "Dairy" } },
    { id: 5, name: "Amul Taaza Milk", description: "1 litre tetra pack", data: { price: 72, unit: "litre", stock: 200, category: "Dairy" } },
    { id: 6, name: "Parle-G Biscuit", description: "800 g family pack", data: { price: 90, unit: "g", stock: 150, category: "Snacks" } },
    { id: 7, name: "Maggi Noodles", description: "Pack of 12", data: { price: 168, unit: "pack", stock: 60, category: "Snacks" } },
    { id: 8, name: "Brooke Bond Red Label", description: "500 g tea", data: { price: 260, unit: "g", stock: 40, category: "Beverages" } },
    { id: 9, name: "Nescafe Classic", description: "100 g jar", data: { price: 330, unit: "g", stock: 25, category: "Beverages" } },
    { id: 10, name: "Surf Excel Matic", description: "2 kg detergent", data: { price: 499, unit: "kg", stock: 35, category: "Household" } },
    { id: 11, name: "Vim Dishwash Bar", description: "Pack of 3", data: { price: 60, unit: "pack", stock: 90, category: "Household" } },
    { id: 12, name: "Colgate Strong Teeth", description: "200 g toothpaste", data: { price: 110, unit: "g", stock: 70, category: "Personal Care" } },
    // Extra items (13 to 85) so "Search for more" has pages to load (20 + 20 + 20 + 20 + 5)
    ...Array.from({ length: 73 }, (_, i) => {
        const id = i + 13
        return { id, name: `Product ${id}`, description: `Sample item ${id}`, data: { price: id * 10, unit: "pcs", stock: id * 2, category: "General" } }
    }),
]

const handleMockSelectOptions: Connect.NextHandleFunction = (req, res, next) => {
    if (!req.url?.startsWith('/mock-api/select-options')) return next()

    const query = new URL(req.url, 'http://localhost').searchParams
    const ids = (query.get('id') || '').split(',').map((id) => id.trim()).filter(Boolean)
    const search = (query.get('search') || '').trim().toLowerCase()
    const limit = Number(query.get('limit')) || 20
    const offset = Number(query.get('offset')) || 0 // Skip this many items (next page)

    const result = ids.length > 0
        ? mockSelectOptions.filter((item) => ids.includes(String(item.id)))
        : mockSelectOptions
            .filter((item) => !search || item.name.toLowerCase().includes(search) || item.description.toLowerCase().includes(search))
            .slice(offset, offset + limit)

    // Small delay so it feels like a real server
    setTimeout(() => {
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(result))
    }, 300)
}

// ---------------------------------------------------------------------------
// Mock API (dev / preview only) for the "Data From API" DataTable demo.
// GET /mock-api/table-rows?page=1&pageSize=10&search=&sortKey=name&sortDir=asc
// Response: { rows: [{ id, name, mobile, city, amount }], total }
// ---------------------------------------------------------------------------
const mockTableCities = ["Ahmedabad", "Rajkot", "Surat", "Vadodara", "Bhavnagar"]

const mockTableRows = Array.from({ length: 135 }, (_, i) => {
    const id = i + 1
    return {
        id,
        name: `Customer ${id}`,
        mobile: `98250 ${String(id).padStart(5, "0")}`,
        city: mockTableCities[i % mockTableCities.length],
        amount: ((id * 731) % 9000) + 500,
    }
})

type MockTableRow = (typeof mockTableRows)[number]

const handleMockTableRows: Connect.NextHandleFunction = (req, res, next) => {
    if (!req.url?.startsWith('/mock-api/table-rows')) return next()

    const query = new URL(req.url, 'http://localhost').searchParams
    const page = Math.max(1, Number(query.get('page')) || 1)
    const pageSize = Number(query.get('pageSize')) || 10
    const search = (query.get('search') || '').trim().toLowerCase()
    const sortKey = query.get('sortKey') as keyof MockTableRow | null
    const sortDir = query.get('sortDir') === 'desc' ? -1 : 1

    // Search → sort → cut out one page, like a real server
    let rows = mockTableRows.filter((row) =>
        !search || [row.name, row.mobile, row.city, String(row.amount)].some((value) => value.toLowerCase().includes(search))
    )
    if (sortKey && sortKey in mockTableRows[0]) {
        rows = [...rows].sort((a, b) => (a[sortKey] === b[sortKey] ? 0 : a[sortKey] < b[sortKey] ? -sortDir : sortDir))
    }
    const total = rows.length
    rows = rows.slice((page - 1) * pageSize, page * pageSize)

    // Small delay so the loading state is visible
    setTimeout(() => {
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ rows, total }))
    }, 500)
}

const mockApiPlugin = (): Plugin => ({
    name: 'mock-api',
    configureServer(server) {
        server.middlewares.use(handleMockSelectOptions)
        server.middlewares.use(handleMockTableRows)
    },
    configurePreviewServer(server) {
        server.middlewares.use(handleMockSelectOptions)
        server.middlewares.use(handleMockTableRows)
    },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), mockApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
