# Qeasy UI — Components: properties ane variants

Aa file ma library na darek component ni properties ane variants che.

```tsx
import { Button, Input, DataTable } from "@qeasysoftwares/qeasy-ui";
import { Save, Plus, Pencil } from "lucide-react"; // icons
```

**Rang na naam** (je property ma rang aapvano hoy tya aa chale): `primary` (bhuro) · `secondary` (grey) · `success` (lilo) · `warning` (pilo) · `danger` (laal) · `info` (aakashi) · `dark` (kalo)

---

## Yadi

- **Buttons:** [Button](#button) · [OutlineButton](#outlinebutton) · [IconButton](#iconbutton) · [FloatingButton](#floatingbutton)
- **Form:** [Input](#input) · [Textarea](#textarea) · [Select](#select) · [MultiSelect](#multiselect) · [AutocompleteInput](#autocompleteinput) · [Checkbox](#checkbox) · [Switch](#switch) · [SegmentedControl](#segmentedcontrol) · [DateRangePicker](#daterangepicker) · [DateNavigator](#datenavigator) · [FileUpload](#fileupload) · [StarRating](#starrating) · [Form](#form) · [FormSection](#formsection)
- **Data:** [DataTable](#datatable) · [Pagination](#pagination) · [StatCard](#statcard) · [Badge](#badge) · [ListItem](#listitem) · [Progress](#progress) · [Skeleton](#skeleton) · [Spinner](#spinner)
- **Popup:** [Modal](#modal) · [DetailModal](#detailmodal) · [BottomSheet](#bottomsheet) · [ConfirmDeleteModal](#confirmdeletemodal) · [CameraModal](#cameramodal) · [DropdownMenu](#dropdownmenu) · [FilterMenu](#filtermenu) · [Tooltip](#tooltip) · [Toast](#toast)
- **Biju:** [Tabs](#tabs) · [Breadcrumbs](#breadcrumbs) · [Accordion](#accordion) · [Alert](#alert) · [Typography](#typography) · [Icon](#icon) · [AccessDenied](#accessdenied) · [GridDecoration](#griddecoration)
- [Madad na functions](#madad-na-functions)

---

# Buttons

## Button

**Aa shu che:** Click karvanu button (Save, Delete, Cancel...).

**Sauthi saral:**
```tsx
<Button onClick={save}>Save</Button>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Rang | primary / secondary / success / warning / danger / info / dark / light, ane ghost (rang vagar) / link (link jevu) | primary |
| `appearance` | Dekhav | solid (bharelo) / gradient / soft (aachho) / outline (fakt border) / dashed (tutak border) / text (fakt lakhan) | solid |
| `size` | Nanu-motu | xs / sm / md / lg / xl, ane icon (chorus, fakt icon mate) | md |
| `icon` | Aagal icon | `{Save}`, `{Plus}`... | nahi |
| `iconPosition` | Icon kai baju | left / right | left |
| `loading` | Farto golo, click band | lakho to chalu | bandh |
| `pill` | Gol khuna | lakho to chalu | bandh |
| `fullWidth` | Puri pahodai | lakho to chalu | bandh |
| `disabled` | Click band | lakho to chalu | bandh |

**Udaharan:**
```tsx
<Button variant="danger" appearance="outline">Delete</Button>
<Button icon={Plus} size="sm" pill>Add</Button>
<Button loading>Saving...</Button>
```

## OutlineButton

**Aa shu che:** Fakt border valo button.

```tsx
<OutlineButton icon={Plus} dashed>Add Row</OutlineButton>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Border no rang | rang na naam | aachho bhuro |
| `icon` | Aagal icon | icon | nahi |
| `iconSize` | Icon ketlo motu | aankdo, jem ke 16 | 14 |
| `dashed` | Tutak-tutak border | lakho to chalu | bandh |
| `pill` | Gol khuna | lakho to chalu | bandh |
| `size` | Nanu-motu | sm / md / lg | md |

## IconButton

**Aa shu che:** Lakhan vagar, fakt icon valo nano button (Edit, Delete mate).

```tsx
<IconButton icon={Pencil} title="Edit" onClick={edit} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `icon` | Kayo icon | icon | **Jaruri** |
| `variant` | Rang | rang na naam | secondary |
| `appearance` | Dekhav | soft / solid / outline / text | soft |
| `size` | Nanu-motu | sm / md / lg | md |
| `pill` | Gol button | lakho to chalu | bandh |
| `loading` | Farto golo | lakho to chalu | bandh |
| `title` | Mouse lai jaata naam dekhay | lakhan | nahi |

## FloatingButton

**Aa shu che:** Screen na niche jamni baju tarto gol button (mobile ma "navu umero" mate).

```tsx
<FloatingButton icon={Plus} text="Add" onClick={openForm} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Rang | rang na naam | primary |
| `icon` | Icon | icon | nahi |
| `text` | Icon ni baju lakhan | lakhan | nahi |

---

# Form

## Input

**Aa shu che:** Lakhan nakhvanu box (naam, mobile, rakam, tarikh, password...).

```tsx
<Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `label` | Box upar naam | lakhan | nahi |
| `value` / `onChange` | Lakhan ane badlay tyare shu karvu | | |
| `type` | Shu nakhvanu | text / number / date / time / password / tel / email | text |
| `placeholder` | Khali box ma jankhu lakhan | lakhan | nahi |
| `required` | Laal `*` dekhay | lakho to chalu | bandh |
| `disabled` | Lakhi na shakay | lakho to chalu | bandh |
| `error` | Niche laal bhul no sandesh | lakhan | nahi |
| `success` | Niche lilo sandesh | lakhan | nahi |
| `hint` | Niche grey madad lakhan | lakhan | nahi |
| `icon` | Andar dabi baju icon | icon | nahi |
| `rightElement` | Andar jamni baju kai pan | | nahi |
| `appearance` | Dekhav | outline (border) / filled (grey bharelo) / underline (fakt niche line) | outline |
| `inputSize` | Nanu-motu | sm / md / lg | md |
| `pill` | Gol khuna | lakho to chalu | bandh |
| `prefixText` | Aagal nanu box, jem ke ₹ | lakhan | nahi |
| `suffixText` | Paachal nanu box, jem ke kg | lakhan | nahi |
| `clearable` | ✕ thi lakhan saaf | lakho to chalu | bandh |
| `onClear` | ✕ dabavta shu karvu | function | nahi |
| `multiline` | Moto, ek karta vadhu line | lakho to chalu | bandh |
| `rows` | Ketli line (multiline ma) | aankdo | 3 |
| `allowEnterSubmit` | Enter thi form submit | lakho to chalu | bandh (Enter thi aagal box ma jaay) |
| `openPickerOnClick` | Tarikh box par click thi calendar khule | true / false | true |
| `showDateFormat` | Tarikh box ma dd-mm-yyyy hammesha dekhay | lakho to chalu | bandh |

`type="password"` ma aankh valu button aapoaap aave.

```tsx
<Input label="Amount" type="number" prefixText="₹" error="Amount nakho" />
<Input label="Date" type="date" />
```

## Textarea

**Aa shu che:** Moto box, ek karta vadhu line lakhva (notes, address).

```tsx
<Textarea label="Notes" rows={4} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `label` | Upar naam | lakhan | nahi |
| `error` / `success` / `hint` | Niche laal / lilo / grey sandesh | lakhan | nahi |
| `icon` | Icon | icon | nahi |
| `required` | Laal `*` | lakho to chalu | bandh |
| `appearance` | Dekhav | outline / filled / underline | outline |
| `showCount` | Ketla akshar lakhya e dekhay | lakho to chalu | bandh |
| `resizable` | Khechi ne motu kari shakay | true / false | true |
| `rows` | Ketli line | aankdo | |
| `maxLength` | Vadhu ma vadhu akshar | aankdo | nahi |

## Select

**Aa shu che:** Yadi mathi ek vastu pasand karvanu box (search sathe).

```tsx
<Select label="City" options={["Surat", "Rajkot"]} value={city} onChange={setCity} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `options` | Yadi | `["A", "B"]` ke `[{ label: "Surat", value: 1 }]` | |
| `value` | Pasand kareli vastu | | **Jaruri** |
| `onChange` | Pasand badlay tyare shu karvu | function | **Jaruri** |
| `label` | Upar naam | lakhan | nahi |
| `placeholder` | Khali hoy tyare lakhan | lakhan | nahi |
| `searchable` | Yadi ma search box | true / false | true |
| `isMulti` | Ek karta vadhu pasand | lakho to chalu | bandh |
| `multiLine` | Lambu naam bije line jaay | lakho to chalu | bandh |
| `size` | Nanu-motu | sm / md / lg | md |
| `clearable` | ✕ thi pasand saaf | lakho to chalu | bandh |
| `icon` | Box ma icon | icon | nahi |
| `showOptionIcon` | Yadi ma icon dekhay | true / false | true |
| `required` / `disabled` | Laal `*` / band | lakho to chalu | bandh |
| `error` | Laal sandesh | lakhan | nahi |

**Server (API) thi yadi lavvi hoy to:**

| Prop | Shu kare | Na lakho to |
|---|---|---|
| `asyncUrl` | Kaya URL thi yadi laavvi | nahi |
| `valueKey` / `labelKey` | Data ma kayu field value ane kayu naam | |
| `descriptionKey` | Darek vastu niche nani biji line | nahi |
| `limit` | Ek vaar ma ketli vastu laavvi | 20 |
| `searchAfterChars` | Ketla akshar pachi server ma search | 0 |
| `minSearchLength` | Ketla akshar pachi search sharu | 0 |
| `loadMore` | Fakt `limit` jetli dekhade, niche "Search for more" | bandh |

```tsx
<Select label="Customer" asyncUrl="/api/customers" valueKey="id" labelKey="name" value={id} onChange={setId} />
```

## MultiSelect

**Aa shu che:** Ek karta vadhu vastu pasand karva. Pasand kareli vastu nana chip tarike dekhay.

```tsx
<MultiSelect label="Tags" options={tags} value={selected} onChange={setSelected} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `options` | Yadi | `[{ id: 1, label: "A" }]` | |
| `value` | Pasand karela id ni yadi | `[1, 2]` | **Jaruri** |
| `onChange` | Pasand badlay tyare | function | **Jaruri** |
| `label` | Upar naam | lakhan | nahi |
| `placeholder` | Khali hoy tyare lakhan | lakhan | "Select items..." |
| `icon` | Icon | icon | nahi |
| `required` / `disabled` | Laal `*` / band | lakho to chalu | bandh |
| `allowCustom` | Yadi ma na hoy evu pan umeri shakay | lakho to chalu | bandh |
| `asyncUrl`, `valueKey`, `labelKey`, `limit` | Server thi yadi (Select jevu) | | limit 20 |

## AutocompleteInput

**Aa shu che:** Lakhta lakhta niche suchan aape evu box.

```tsx
<AutocompleteInput label="Area" value={area} onChange={setArea} suggestions={["Adajan", "Vesu"]} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `value` / `onChange` | Lakhan ane badlay tyare | | **Jaruri** |
| `suggestions` | Suchan ni yadi | `["A", "B"]` | khali |
| `minLength` | Ketla akshar pachi suchan | aankdo | 3 |
| `label`, `placeholder`, `error` | Naam, jankhu lakhan, laal sandesh | lakhan | nahi |
| `icon` | Icon | icon | nahi |
| `required` | Laal `*` | lakho to chalu | bandh |
| `multiline` / `rows` | Moto box / ketli line | | bandh / 3 |

## Checkbox

**Aa shu che:** Ha/na mate tick box.

```tsx
<Checkbox checked={agree} onChange={setAgree} label="I agree" />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `checked` | Tick che ke nahi | true / false | **Jaruri** |
| `onChange` | Tick badlay tyare (sidhu true/false aave) | function | **Jaruri** |
| `label` | Baju ma lakhan | lakhan | nahi |
| `description` | Niche nanu lakhan | lakhan | nahi |
| `color` | Rang | rang na naam | primary |
| `boxSize` | Nanu-motu | sm / md / lg | md |
| `round` | Gol box | lakho to chalu | bandh |
| `indeterminate` | Tick ni jagya e `-` (thoda pasand) | lakho to chalu | bandh |

## Switch

**Aa shu che:** Chalu/bandh karvanu button.

```tsx
<Switch checked={active} onChange={setActive} label="Active" />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `checked` / `onChange` | Chalu che ke nahi / badlay tyare | | **Jaruri** |
| `label` / `description` | Lakhan / niche nanu lakhan | lakhan | nahi |
| `color` | Rang | rang na naam | primary |
| `size` | Nanu-motu | sm / md / lg | md |
| `labelPosition` | Lakhan kai baju | left / right | right |
| `disabled` | Band | lakho to chalu | bandh |

## SegmentedControl

**Aa shu che:** Jodayela buttons ma thi ek pasand karvanu (jem ke Cash / UPI / Card).

```tsx
<SegmentedControl
    options={[{ label: "Cash", value: "cash" }, { label: "UPI", value: "upi" }]}
    value={mode}
    onChange={setMode}
/>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `options` | Buttons ni yadi | `[{ label, value, icon }]` | **Jaruri** |
| `value` / `onChange` | Pasand / badlay tyare | | **Jaruri** |
| `label` | Upar naam | lakhan | nahi |
| `color` | Rang | rang na naam | primary |
| `appearance` | Dekhav | solid / soft | solid |
| `size` | Nanu-motu | sm / md / lg | md |
| `pill` | Gol khuna | lakho to chalu | bandh |
| `required` / `disabled` | Laal `*` / band | lakho to chalu | bandh |

## DateRangePicker

**Aa shu che:** "Thi – sudhi" tarikh pasand karva. Ema taiyar vikalp che: Today, Yesterday, Last 7 Days, Last 30 Days, This Month, Last Month, Custom.

```tsx
<DateRangePicker value={range} onChange={setRange} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `value` | Pasand kareli tarikh | `{ from: "2026-12-01", to: "2026-12-31" }` | **Jaruri** |
| `onChange` | Badlay tyare | function | **Jaruri** |
| `label` | Upar naam | lakhan | nahi |
| `placeholder` | Khali hoy tyare | lakhan | "Select Date Range" |
| `disabled` | Band | lakho to chalu | bandh |
| `minDate` / `maxDate` | Aa pehla / pachi ni tarikh na pasand thay | tarikh | nahi |

## DateNavigator

**Aa shu che:** Ek tarikh (ke mahino) ane baju ma ‹ › tir, aagal-paachal javva.

```tsx
<DateNavigator value={day} onChange={setDay} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `value` / `onChange` | Tarikh / badlay tyare | | **Jaruri** |
| `mode` | Divas pramane ke mahina pramane | date / month | date |
| `appearance` | Dekhav | line / boxed / soft | line |
| `minDate` / `maxDate` | Seema | tarikh | nahi |

## FileUpload

**Aa shu che:** File ke photo upload karva (kheñchi ne mukvi, button thi, ke camera thi).

```tsx
<FileUpload label="Documents" multiple value={files} onChange={setFiles} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `value` / `onChange` | Pasand kareli files / badlay tyare | | |
| `variant` | Kevu dekhay | dropzone (motu khanu) / compact / input (box jevu) / button / avatar (gol photo) / card | dropzone |
| `appearance` | Border | dashed / solid / soft | dashed |
| `size` | Nanu-motu | sm / md / lg | md |
| `accept` | Kai file chale | jem ke `"image/*"`, `".pdf"` | badhi |
| `multiple` | Ek karta vadhu file | lakho to chalu | bandh |
| `maxFiles` | Vadhu ma vadhu ketli file | aankdo | nahi |
| `maxSizeMB` | File vadhu ma vadhu ketli moti (MB) | aankdo | 5 |
| `label`, `title`, `subtitle`, `hint` | Lakhan | lakhan | |
| `error` / `success` | Laal / lilo sandesh | lakhan | nahi |
| `buttonText` | Button par lakhan | lakhan | "Upload File" |
| `placeholder` | Khali hoy tyare | lakhan | "Choose a file..." |
| `required`, `disabled`, `loading`, `pill` | Laal `*`, band, farto golo, gol khuna | lakho to chalu | bandh |
| `progress` | Upload ketlu thayu (0 thi 100) | aankdo | nahi |
| `showPreview` | Pasand kareli file dekhay | true / false | true |
| `allowCamera` | Camera thi photo | lakho to chalu | bandh |
| `cameraTitle` | Camera button nu lakhan | lakhan | "Take Photo" |

```tsx
<FileUpload variant="avatar" accept="image/*" allowCamera value={photo} onChange={setPhoto} />
```

## StarRating

**Aa shu che:** Taara (ke smiley) thi rating.

```tsx
<StarRating value={rating} onChange={setRating} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `value` | Ketla taara | aankdo | **Jaruri** |
| `onChange` | Badlay tyare. Na aapo to fakt jova mate | function | nahi |
| `max` | Ketla taara | aankdo | 5 |
| `size` | Taaro ketlo motu (px) | aankdo | 22 |
| `color` | Rang | yellow / red / green / blue | yellow |
| `variant` | Taara ke smiley | star / smiley | star |
| `allowHalf` | Adadho taaro | lakho to chalu | bandh |
| `showValue` | Baju ma aankdo | lakho to chalu | bandh |
| `showLabel` | Baju ma shabd (jem ke "Good") | lakho to chalu | bandh |
| `labels` | E shabdo badlva | `["Bad", ...]` | taiyar |
| `label` / `required` | Upar naam / laal `*` | | |

## Form

**Aa shu che:** Form, jema **Enter** dabavta aagal na box ma jaay. Mouse vagar form bharay.

```tsx
<Form onSubmit={save}> ... </Form>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `enableEnterNext` | Enter thi aagal box ma jaay | true / false | true |
| `onSubmit` | Form submit thay tyare | function | |

## FormSection

**Aa shu che:** Form na boxes ne ek mathala (title) heth bhega karvanu box. `DetailRow` thi "Naam: Ramesh" jevi line bane.

```tsx
<FormSection title="Customer" icon={User}>
    <DetailRow label="Name" value="Ramesh" />
</FormSection>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `title` | Mathalu | lakhan | nahi |
| `icon` | Mathala aagal icon | icon | nahi |
| `headerActions` | Mathala ni jamni baju buttons | | nahi |
| `variant` | Dekhav | default / table | default |
| `labelWidth` | Andar ni DetailRow na naam ni pahodai | jem ke `"120px"` | |

`DetailRow` na props: `label` (naam), `value` (kimat), `labelWidth`.

---

# Data

## DataTable

**Aa shu che:** Mahiti ne table ma batavva. Search, sort (kram), filter, page, row par buttons, checkbox, total, badhu andar j che.

**Sauthi saral:**
```tsx
<DataTable
    data={customers}
    columns={[
        { header: "Name", accessor: "name" },
        { header: "Amount", accessor: "amount", numeric: true },
    ]}
/>
```

**1) Column ni setting** (`columns` ma darek column mate):

| Setting | Shu kare | Udaharan |
|---|---|---|
| `header` | Column nu mathalu | `"Name"` |
| `accessor` | Kayu field batavvu, ke potanu banavelu | `"name"` ke `(row) => row.first + " " + row.last` |
| `sortable` | Mathala par click thi kram | `sortable: true` |
| `sortKey` / `searchKey` | Kram / search kaya field thi karvi | `"name"` |
| `numeric` | Aankda, jamni baju | `numeric: true` |
| `centered` / `align` | Vacche / dabi / jamni baju | `align: "center"` |
| `width` / `minWidth` / `maxWidth` | Pahodai | `"120px"` |
| `wrap` | Lambu lakhan bije line jaay ("..." nahi) | `wrap: true` |
| `visible` | `false` lakho to column chhupay | `visible: false` |
| `freeze` | Aadu scroll karta pan column sthir rahe | `"left"` / `"right"` |
| `footer` | Niche total ni line ma shu batavvu | `(rows) => total(rows)` |
| `onClick` | Aa column ni cell par click thata | function |

**2) Row par buttons** (`rowActions`): darek ma `label` (naam), `icon`, `onClick` (shu karvu). `showInMoreMenu: true` lakho to ⋮ menu ma jaay. `disabled` thi amuk row ma band thay.

```tsx
rowActions={[{ label: "Edit", icon: Pencil, onClick: (row) => edit(row) }]}
```

**3) Table ni setting:**

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `data` | Rows ni yadi | | **Jaruri** |
| `columns` | Columns ni yadi | | **Jaruri** |
| `rowActions` | Darek row par buttons | upar juo | nahi |
| `onRowClick` | Row par click thata | function | nahi |
| `onCellClick` | Koi pan cell par click thata | function | nahi |
| `onView` | Row jova mate | function | nahi |
| `pageSize` | Ek page ma ketli row | aankdo | 50 |
| `hidePagination` | Page vagar badhi row | lakho to chalu | bandh |
| `hideSearch` | Search box chhupavvu | lakho to chalu | bandh |
| `minimalSearch` | Border vagar nu search | lakho to chalu | bandh |
| `searchPlaceholder` | Search box nu jankhu lakhan | lakhan | "Search here..." |
| `showFilter` | Filter dropdown | lakho to chalu | bandh |
| `filterOptions` / `filterKey` / `onFilterChange` / `filterIcon` | Filter ni yadi, field, badlay tyare, icon | | "All Items" |
| `filterPosition` | Filter kai baju | left / right | left |
| `rightActions` | Upar jamni baju potana buttons | | nahi |
| `middleContent` | Toolbar ane table vacche kai pan | | nahi |
| `hideActions` | Row buttons chhupavva | lakho to chalu | bandh |
| `defaultSortKey` / `defaultSortDirection` | Sharu ma kaya field thi kram, chadto/utarto | field / asc ke desc | nahi / asc |
| `striped` | Ek-ek row alag rang | lakho to chalu | bandh |
| `bordered` | Columns vacche line | lakho to chalu | bandh |
| `compact` | Nani row (ochhi jagya) | lakho to chalu | bandh |
| `noBorder` | Bahar ni border nahi | lakho to chalu | bandh |
| `isLoading` | "Loading data..." dekhay | lakho to chalu | bandh |
| `getRowClassName` | Amuk row no rang badlvo | function | nahi |
| `showFooter` | Niche total ni line | lakho to chalu | bandh |
| `selectable` | Darek row aagal checkbox | lakho to chalu | bandh |
| `selectedIds` / `onSelectionChange` | Pasand kareli rows / badlay tyare | | nahi |
| `onSortedDataChange` | Kram/filter pachi ni rows aape | function | nahi |

**4) Server thi data (ek page ek vaar):**

| Prop | Shu kare |
|---|---|
| `serverSide` | Chalu karo to page, kram, search server kare |
| `totalCount` | Kul ketli row server par che |
| `currentPage` / `onPageChange` | Atyar nu page / page badlay tyare |
| `onSortChange` / `onSearchChange` | Kram / search badlay tyare |

Table ni niche nu page vadu [Pagination](#pagination) j che (nanu, "Prev / Next" lakhan sathe).

## Pagination

**Aa shu che:** Page badlva na buttons (‹ 1 … 4 5 6 … 12 ›).

```tsx
<Pagination page={page} totalPages={12} onChange={setPage} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `page` | Atyar nu page | aankdo | **Jaruri** |
| `totalPages` | Kul page | aankdo | **Jaruri** |
| `onChange` | Page badlay tyare | function | **Jaruri** |
| `appearance` | Dekhav | joined (jodayela) / separated (alag) / soft / simple ("Page 5 of 12") / minimal (border vagar) | joined |
| `size` | Height | sm (24px) / md (30px) / lg (40px) | md |
| `color` | Atyar na page no rang | rang na naam | primary |
| `pill` | Gol buttons | lakho to chalu | bandh |
| `showFirstLast` | « » pehla/chhella page na button | lakho to chalu | bandh |
| `showLabels` | "Prev" / "Next" lakhan | lakho to chalu | bandh |
| `siblings` | Vacche ketla page na number dekhay | aankdo | 1 |

## StatCard

**Aa shu che:** Dashboard par naam, motu aankdo ane icon valu card (jem ke "Customers 1,240").

```tsx
<StatCard label="Customers" value="1,240" icon={Users} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `label` | Nanu naam | lakhan | **Jaruri** |
| `value` | Motu aankdo | lakhan ke aankdo | **Jaruri** |
| `icon` | Icon | icon | nahi |
| `appearance` | Dekhav | default (safed) / soft (aachho rang) / solid (bharelo rang) / accent (dabi baju rang ni line) | default |
| `variant` | Rang (soft, solid, accent ma) | rang na naam | primary |
| `color` / `bg` | default ma icon no rang / background (class) | | bhuro |
| `trend` | Nanu lakhan, jem ke "+12%" | lakhan | nahi |
| `size` | Nanu-motu | sm / md / lg | md |
| `roundIcon` | Icon nu box gol | lakho to chalu | bandh |
| `pill` | Aakhu card gol | lakho to chalu | bandh |
| `isLoading` | Aankda ni jagya e grey patti | lakho to chalu | bandh |

```tsx
<StatCard label="Collection" value="₹ 5,40,000" icon={Wallet} appearance="solid" variant="success" />
```

## Badge

**Aa shu che:** Nano status label (Paid, Pending...). Joie to click kari ne status badli shakay.

```tsx
<Badge variant="success">Paid</Badge>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Rang | success / warning / danger / error / info / default / secondary / primary / dark | default |
| `appearance` | Dekhav | soft / solid / outline | soft |
| `size` | Nanu-motu | md / lg | md |
| `pill` | Gol khuna | lakho to chalu | bandh |
| `dot` | Aagal nano rangin tapko | lakho to chalu | bandh |
| `icon` | Icon | icon | nahi |
| `options` | Click thata khulti yadi | `["Pending", "Paid"]` | nahi |
| `onSelect` | Yadi mathi pasand thata | function | nahi |
| `statusMap` | Kaya lakhan ne kayo rang | `{ Paid: "success" }` | |
| `disabled` | Click band | lakho to chalu | bandh |
| `valueKey`, `labelKey`, `variantKey`, `getOption...` | `options` object hoy to kayu field vaprvu | | |

```tsx
<Badge options={["Pending", "Paid"]} onSelect={setStatus}>{status}</Badge>
```

## ListItem

**Aa shu che:** Yadi ni ek line, aagal akshar valo golo (avatar) sathe.

```tsx
<ListItem avatarChar="R" onClick={open}>Ramesh Patel</ListItem>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `avatarChar` | Golama akshar | ek akshar | nahi |
| `onClick` | Click thata | function | nahi |
| `rightElement` | Jamni baju kai pan | | nahi |
| `selected` | Pasand thayeli dekhay | lakho to chalu | bandh |
| `disabled` | Band | lakho to chalu | bandh |
| `roundAvatar` | Avatar gol | lakho to chalu | bandh |
| `accent` | Baju ma rangin line | lakho to chalu | bandh |
| `variant` | Rang | rang na naam | primary |

## Progress

**Aa shu che:** Kaam ketlu thayu e batavti patti. `CircleProgress` = gol version.

```tsx
<Progress value={60} showValue="right" />
<CircleProgress value={75} />
```

**Progress (patti):**

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `value` / `max` | Ketlu thayu / kul | aankdo | 0 / 100 |
| `color` | Rang | rang na naam | primary |
| `size` | Jadai | xs / sm / md / lg | md |
| `label` | Upar lakhan | lakhan | nahi |
| `showValue` | % kya dekhay | none / right / inside / above | none |
| `striped` | Pattao | lakho to chalu | bandh |
| `animated` | Halta pattao | lakho to chalu | bandh |
| `indeterminate` | Ketlu thayu khabar na hoy tyare halti patti | lakho to chalu | bandh |
| `pill` | Gol cheda | true / false | true |
| `segments` | Ek patti ma ghana bhag | `[{ value: 30, color: "success" }]` | nahi |

**CircleProgress (golo):** `value` (0), `max` (100), `color` (primary), `size` px ma (64), `thickness` jadai (6), `showValue` (true), `label`, `indeterminate`.

## Skeleton

**Aa shu che:** Data aave tya sudhi grey chamakti jagya.

| Component | Shu kare |
|---|---|
| `Skeleton` | Ek grey patti. Size `className` thi, jem ke `"h-4 w-32"` |
| `ListSkeleton` | `count` jetli line (na lakho to 5) |
| `CardSkeleton` | `count` jetla card (na lakho to 3) |
| `DetailSkeleton` | Details page jevu |

```tsx
{loading ? <ListSkeleton count={4} /> : <MyList />}
```

## Spinner

**Aa shu che:** Farto loading golo.

```tsx
<Spinner label="Loading..." />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Prakar | ring / half / dots / pulse / bars / grow / icon / refresh | ring |
| `color` | Rang | rang na naam, ke white | primary |
| `size` | Nanu-motu | xs / sm / md / lg / xl | md |
| `label` | Baju ma lakhan | lakhan | nahi |
| `labelPosition` | Lakhan kya | right / bottom | right |

---

# Popup

## Modal

**Aa shu che:** Popup bari. ✕, bahar click, ke mobile na Back button thi bandh thay.

```tsx
<Modal isOpen={open} onClose={() => setOpen(false)} title="Edit" footer={<Button>Save</Button>}>
    ... andar nu ...
</Modal>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `isOpen` | Khulli che ke nahi | true / false | **Jaruri** |
| `onClose` | Bandh karta | function | **Jaruri** |
| `title` | Mathalu | lakhan | **Jaruri** |
| `footer` | Niche buttons | | nahi |
| `maxWidth` | Pahodai | `"max-w-md"`, `"max-w-2xl"`... | max-w-md |
| `position` | Kya khule | center / top / bottom | center |
| `noPadding` | Andar jagya nahi | lakho to chalu | bandh |
| `allowOverflow` | Andar nu dropdown bahar jai shake | lakho to chalu | bandh |
| `closeOnBackdropClick` | Bahar click thi bandh | true / false | true |
| `compact` | Ochhi jagya | lakho to chalu | bandh |

## DetailModal

**Aa shu che:** Ek record ni puri mahiti jova nu popup (fakt jovanu, edit nahi).

```tsx
<DetailModal
    isOpen={open}
    onClose={close}
    sections={[{ title: "Customer", items: [{ label: "Name", value: "Ramesh" }] }]}
/>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `isOpen` / `onClose` | Khulli / bandh | | **Jaruri** |
| `sections` | Bhag (niche juo) | | **Jaruri** |
| `title` | Mathalu | lakhan | "Details" |
| `footer` | Niche buttons | | nahi |
| `maxWidth` | Pahodai | | max-w-lg |
| `appearance` | Dekhav | bordered / plain / striped / stacked | bordered |
| `isLoading` | Data aave tya sudhi grey lines | lakho to chalu | bandh |
| `position` | Kya khule | center / top / bottom | |

**Section 3 prakar na (darek ma `title` ane `icon` aapi shakay):**
- **Naam-kimat:** `{ items: [{ label: "Name", value: "Ramesh" }], columns: 2 }`
- **Yadi (table):** `{ columns: [{ header: "Item" }], rows: [["Pen"]], total: ["1"] }`
- **Lakhan:** `{ text: "Notes..." }`

## BottomSheet

**Aa shu che:** Niche (ke baju) thi sarkine aavtu panel, mobile mate saru.

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `isOpen` / `onClose` | Khulli / bandh | | **Jaruri** |
| `title` / `footer` | Mathalu / niche buttons | | nahi |
| `placement` | Kai baju thi aave | bottom / top / left / right | bottom |
| `maxHeight` | Vadhu ma vadhu unchai | | 90vh |
| `fullScreen` | Aakhi screen | lakho to chalu | bandh |
| `fullWidth` | Computer par pan puri pahodai | lakho to chalu | bandh |
| `closeOnBackdropClick` | Bahar click thi bandh | true / false | true |

## ConfirmDeleteModal

**Aa shu che:** Delete karta pehla "Kharekhar delete karvu che?" puchhtu popup.

```tsx
<ConfirmDeleteModal isOpen={open} onClose={close} onConfirm={remove} itemName="Invoice #12" />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `isOpen` / `onClose` / `onConfirm` | Khulli / bandh / delete dabavta | | **Jaruri** |
| `title` | Mathalu | lakhan | "Delete Record" |
| `itemName` / `prompt` / `message` | Shu delete thay che e lakhan | | |
| `deleteLabel` | Button par lakhan | lakhan | "Delete" |
| `loading` | Button par farto golo | lakho to chalu | bandh |

## CameraModal

**Aa shu che:** Camera thi photo padvanu popup (joie to kaapi pan shakay).

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `isOpen` / `onClose` | Khulli / bandh | | **Jaruri** |
| `onCapture` | Photo padya pachi (file aave) | function | **Jaruri** |
| `title` | Mathalu | lakhan | "Capture Photo" |
| `cropOptions` | Kaapva na sadhan | lakho to chalu | bandh |
| `defaultAspectRatio` | Photo nu maap (1 = chorus) | aankdo | 1 |
| `lockAspectRatio` | Maap badli na shakay | lakho to chalu | bandh |
| `autoCropWithMask` | Aapoaap kaapi aape | lakho to chalu | bandh |

## DropdownMenu

**Aa shu che:** Click karta khultu menu (Edit, Delete...).

```tsx
<DropdownMenu
    trigger={<IconButton icon={MoreVertical} />}
    items={[{ label: "Delete", onClick: remove, variant: "danger" }]}
/>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `trigger` | Shena par click thi khule | button ke kai pan | **Jaruri** |
| `items` | Menu ni lines: `label`, `icon`, `onClick`, `variant` (default / danger / success), `disabled` | | **Jaruri** |
| `align` | Kai baju khule | left / right | right |

## FilterMenu

**Aa shu che:** "Filters" button, click thata panel khule. Andar tamara potana boxes muko.

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `activeCount` | Button par ketla filter chalu e aankdo | aankdo | 0 |
| `label` | Button nu lakhan | lakhan | "Filters" |
| `variant` | Rang | primary / secondary | secondary |
| `align` | Kai baju khule | left / right | aapoaap |

## Tooltip

**Aa shu che:** Mouse lai jaata dekhatu nanu suchan.

```tsx
<Tooltip content="Edit"><IconButton icon={Pencil} /></Tooltip>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `content` | Suchan nu lakhan | lakhan | **Jaruri** |
| `position` | Kai baju | top / bottom / left / right | top |
| `color` | Rang | dark / light / primary / success / danger | dark |

## Toast

**Aa shu che:** Khune aavto nano sandesh ("Saved", "Error"...), thodi vaar ma jato rahe.

**1) App ma ek j vaar** (sauthi upar): `<Toaster />`

**2) Pachi game tya:**
```tsx
showToast("Saved", { type: "success" });
showToast("Upload failed", { type: "error", description: "Fari try karo" });
showPromiseToast(saveData(), { loading: "Saving...", success: "Saved", error: "Failed" });
dismissAllToasts(); // badha bandh
```

| Setting | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `type` | Prakar | default / success / error / warning / info / loading | default |
| `appearance` | Dekhav | light / soft / solid / accent / dark / header | light |
| `description` | Biji line | lakhan | nahi |
| `action` | Andar button | `{ label: "Undo", onClick: undo }` | nahi |
| `closable` | ✕ button | true / false | true |
| `duration` | Ketli vaar dekhay (milisecond) | 3000 = 3 second | 3000 (loading ma bandh na karo tya sudhi) |
| `id` | E j id thi juno toast badlay | lakhan | nahi |
| `time` | header dekhav ma samay, jem ke "Just now" | lakhan | nahi |

---

# Biju

## Tabs

**Aa shu che:** Ek j jagya e alag alag bhag vacche badlvanu (Info / Bills / Payments).

```tsx
<Tabs tabs={[{ id: "info", label: "Info" }, { id: "bills", label: "Bills" }]} activeTab={tab} onChange={setTab} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `tabs` | Tab ni yadi: `id`, `label`, `icon`, `disabled` | | **Jaruri** |
| `activeTab` / `onChange` | Kayo tab chalu / badlay tyare | | **Jaruri** |
| `appearance` | Dekhav | underline (niche line) / pills (gol) / boxed (khana) | underline |
| `fullWidth` | Puri pahodai ma faylay | lakho to chalu | bandh |

## Breadcrumbs

**Aa shu che:** Tame kaya page par cho eno rasto: Home › Customers › Ramesh. Chhelli vastu = atyar nu page.

```tsx
<Breadcrumbs items={[{ label: "Customers", onClick: back }, { label: "Ramesh" }]} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `items` | Rasta na bhag: `label`, `icon`, `onClick` | | **Jaruri** |
| `separator` | Vacche nishan | chevron (›) / slash (/) / dot / arrow / dash | chevron |
| `appearance` | Dekhav | plain / soft / bordered / pills / arrows | plain |
| `showHome` | Pehla ghar no icon | lakho to chalu | bandh |
| `maxItems` | Vadhu hoy to vacche "..." | aankdo | nahi |
| `size` | Nanu-motu | sm / md / lg | md |

## Accordion

**Aa shu che:** Click karta khule-bandh thata bhag (jem ke FAQ).

```tsx
<Accordion items={[{ id: "1", title: "Payment?", content: "UPI ke cash." }]} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `items` | Bhag: `id`, `title`, `content`, `icon`, `subtitle`, `disabled` | | **Jaruri** |
| `appearance` | Dekhav | bordered / separated / flush / soft / primary | bordered |
| `multiple` | Ek sathe ghana khula | lakho to chalu | bandh |
| `defaultOpen` | Sharu ma kaya khula (id) | `["1"]` | koi nahi |
| `toggleIcon` | Nishan | chevron (˅) / plus (+) | chevron |
| `iconPosition` | Nishan kai baju | left / right | right |
| `size` | Nanu-motu | sm / md / lg | md |

## Alert

**Aa shu che:** Mahatva no sandesh batavvanu box (jankari, chetavani, bhul).

```tsx
<Alert variant="warning" title="Payment baki">15 tarikh pehla bharo.</Alert>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Rang | rang na naam | info |
| `appearance` | Dekhav | soft / solid / outline / accent | soft |
| `title` | Mathalu | lakhan | nahi |
| `icon` | Icon. `false` lakho to icon nahi | icon / false | aapoaap |
| `closable` / `onClose` | ✕ button / bandh karta | | bandh |
| `actions` | Sandesh niche buttons | | nahi |
| `size` | Nanu-motu | sm / md | md |
| `banner` | Puri pahodai ni patti | lakho to chalu | bandh |

## Typography

**Aa shu che:** Mathala ane lakhan ek sarkha dekhay e mate.

```tsx
<Typography variant="h3">Customers</Typography>
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `variant` | Prakar | display / h1–h6 (mathala) / subtitle / body-lg / body / body-sm / caption / overline / label / code / number | body |
| `color` | Rang | default / muted / light / primary / secondary / success / warning / danger / info / white | default |
| `weight` | Jadu-patlu | light / normal / medium / semibold / bold / extrabold | |
| `align` | Kai baju | left / center / right / justify | |
| `transform` | Mota-nana akshar | uppercase / lowercase / capitalize | |
| `italic` / `underline` / `strike` | Trasu / niche line / vacche line | lakho to chalu | bandh |
| `truncate` | Ek j line, baki "..." | lakho to chalu | bandh |
| `lines` | Vadhu ma vadhu ketli line | 2 / 3 / 4 | |
| `as` | Kayo HTML tag | jem ke `"span"` | |

## Icon

**Aa shu che:** Rang ane background valo icon. Upar laal aankdo (badge) pan mukay.

```tsx
<Icon icon={Bell} appearance="soft" badge={3} />
```

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `icon` | Kayo icon | icon | **Jaruri** |
| `color` | Rang | rang na naam, ke muted | primary |
| `appearance` | Dekhav | plain / soft / solid / outline | plain |
| `shape` | Akar | square / circle | square |
| `size` | Nanu-motu | xs / sm / md / lg / xl | md |
| `strokeWidth` | Line ni jadai | aankdo | 2 |
| `badge` | Upar laal aankdo ke tapko | aankdo / true | nahi |
| `spin` | Farto | lakho to chalu | bandh |

## AccessDenied

**Aa shu che:** Permission na hoy tyare batavvanu aakhu page.

| Prop | Shu kare | Na lakho to |
|---|---|---|
| `title` | Mathalu | "Access Denied" |
| `description` | Lakhan | taiyar sandesh |
| `variant` | Rang: danger / warning / primary | danger |
| `showBack` | "Back" button | chalu |

## GridDecoration

**Aa shu che:** Fakt shobha mate nu background design.

| Prop | Shu kare | Kai lakhi shakay | Na lakho to |
|---|---|---|---|
| `pattern` | Design | shapes / blobs / aurora / bubbles / dots / grid / squares / diagonal / cross / checker / rings / waves / zigzag / hexagon / triangles | shapes |
| `color` | Rang | red / blue / green / purple / orange | red |
| `opacity` | Jankhu-gadhu (0 thi 1) | aankdo | 1 |
| `showOverlay` | Upar safed parat | lakho to chalu | bandh |

---

# Madad na functions

| Naam | Shu kare |
|---|---|
| `showToast`, `showPromiseToast`, `dismissAllToasts` | Toast sandesh. Upar [Toast](#toast) juo |
| `setRequest` | Select/MultiSelect na `asyncUrl` mate tamaro potano API client (login token sathe) vaprvo. App sharu thata ek vaar: `setRequest((url, params) => axiosApi.get(url, { params }))` |
| `cn` | CSS class jodva |
| `triggerProgrammaticBack` | Upar nu popup Back dabavya jem bandh kare |
| Tarikh na functions | `formatDateDisplay`, `formatDateFull`, `getTodayDateString`, `toDateDb`, `isToday` vagere. Badha `src/utils/dateUtils.ts` ma che |
