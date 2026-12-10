# Library update અને publish કરવાના steps

Package: **`@qeasysoftwares/qeasy-ui`** · npm account: **`qeasysoftwares`**

---

## 1. Library માં changes કરો

- Components `src/components/ui/` માં છે.
- નવો component બનાવો તો તેને `src/index.ts` માંથી export કરવાનું ભૂલશો નહીં, નહીંતર બીજા projects તેને import નહીં કરી શકે.
- Demo app માં test કરો:

```
npm run dev
npm run lint
```

## 2. Library build કરો

```
npm run build:lib
```

આ `dist-lib/` folder ફરીથી બનાવે છે. npm પર આ જ folder publish થાય છે, એટલે **build કર્યા વગર publish ન કરવું**, નહીંતર જૂનો code publish થશે.

## 3. Changes git માં commit કરો

`npm version` (step 4) git working tree clean ન હોય તો error આપે છે, એટલે પહેલા commit કરો:

```
git add .
git commit -m "feat: what you changed"
```

## 4. Version વધારો

npm પર એક જ version બે વાર publish નથી થઈ શકતું, એટલે દરેક publish પહેલા version વધારવું જરૂરી છે.
Change પ્રમાણે આમાંથી **એક** command ચલાવો:

| Command | ક્યારે વાપરવું | Example |
|---|---|---|
| `npm version patch` | Bug fix, નાનો style fix | 1.0.0 → 1.0.1 |
| `npm version minor` | નવો component અથવા નવો prop (જૂનો code ચાલતો રહે) | 1.0.0 → 1.1.0 |
| `npm version major` | Breaking change: prop rename/remove, component remove | 1.0.0 → 2.0.0 |

આ command `package.json` માં version બદલે છે, git commit બનાવે છે અને `v1.0.1` જેવો git tag પણ બનાવે છે.

## 5. Publish કરો

પહેલા check કરો કે npm માં login છો:

```
npm whoami
```

જો `qeasysoftwares` ન આવે તો `npm login` કરો. પછી:

```
npm publish
```

- `package.json` માં `publishConfig.access = "public"` છે, એટલે `--access=public` લખવાની જરૂર નથી.
- જો 2FA (OTP) માંગે તો: `npm publish --otp=123456` (તમારા authenticator app નો code).
- Publish પહેલા કઈ files જશે તે જોવું હોય તો: `npm pack --dry-run`

## 6. Git push કરો (tag સાથે)

```
git push --follow-tags
```

## 7. Check કરો

```
npm view @qeasysoftwares/qeasy-ui version
```

નવો version દેખાવો જોઈએ.

## 8. બીજા project માં નવો version લો

જે project માં library વાપરો છો ત્યાં:

```
npm install @qeasysoftwares/qeasy-ui@latest
```

---

## ટૂંકમાં (દર વખતે આ જ order)

```
npm run build:lib
git add .
git commit -m "feat: ..."
npm version patch        # અથવા minor / major
npm publish
git push --follow-tags
```

---

## ધ્યાન રાખવા જેવી વાતો

- **ભૂલથી ખોટું publish થઈ ગયું?** નવો fix કરીને નવો patch version publish કરો. `npm unpublish @qeasysoftwares/qeasy-ui@1.0.1` ફક્ત 72 કલાકની અંદર જ ચાલે છે, અને એ જ version number ફરી ક્યારેય વાપરી નહીં શકાય.
- **જૂનો version વાપરવાની ના પાડવી હોય તો:**
  `npm deprecate @qeasysoftwares/qeasy-ui@1.0.1 "Please upgrade to 1.0.2"`
- **`E403 ... cannot publish over the previously published versions`** error આવે તો version વધારવાનું રહી ગયું છે, step 4 કરો.
- **`npm version` માં "Git working directory not clean"** error આવે તો step 3 (commit) રહી ગયું છે.
