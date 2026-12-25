---
permalink: cli
description: អ្វីៗទាំងអស់ដែលអ្នកអាចធ្វើក្នុង Obsidian ក៏អាចធ្វើបានតាមបន្ទាត់ពាក្យបញ្ជាដែរ។
---
Obsidian CLI គឺជាចំណុចប្រទាក់បន្ទាត់ពាក្យបញ្ជាដែលអនុញ្ញាតឱ្យអ្នកបញ្ជា Obsidian ពីស្ថានីយរបស់អ្នក ដើម្បីសរសេរស្គ្រីប ធ្វើការងារដោយស្វ័យប្រវត្តិ និងរួមបញ្ចូលជាមួយឧបករណ៍ខាងក្រៅ។

អ្វីៗដែលអ្នកអាចធ្វើក្នុង Obsidian អ្នកក៏អាចធ្វើតាមបន្ទាត់ពាក្យបញ្ជាបានដែរ។ Obsidian CLI ក៏មាន [[#ពាក្យបញ្ជាសម្រាប់អ្នកអភិវឌ្ឍន៍|ពាក្យបញ្ជាសម្រាប់អ្នកអភិវឌ្ឍន៍]] ដើម្បីចូលប្រើឧបករណ៍អភិវឌ្ឍន៍ ពិនិត្យធាតុ ថតរូបអេក្រង់ ផ្ទុកកម្មវិធីជំនួយឡើងវិញ និងធ្វើការងារផ្សេងទៀត។

![[obsidian-cli.mp4#interface]]

> [!warning] ត្រូវការកម្មវិធីដំឡើង Obsidian 1.12
> ដើម្បីប្រើ CLI អ្នកត្រូវការកម្មវិធីដំឡើង Obsidian 1.12។ សូមមើល [[អាប់ដេត Obsidian#ការអាប់ដេតកម្មវិធីដំឡើង|មគ្គុទ្ទេសក៍អាប់ដេតកំណែកម្មវិធីដំឡើង]]។

## ដំឡើង Obsidian CLI

ដំឡើងកំណែទៅ [[អាប់ដេត Obsidian|កំណែកម្មវិធីដំឡើង Obsidian]] ចុងក្រោយបំផុត (1.12.7 ឬថ្មីជាងនេះ)។

បើកដំណើរការ Obsidian CLI ក្នុង Obsidian៖

1. ចូលទៅ **ការកំណត់** → **ទូទៅ**។
2. បើកដំណើរការ **ចំណុចប្រទាក់បន្ទាត់ពាក្យបញ្ជា**។
3. អនុវត្តតាមសេចក្ដីណែនាំនៅលើអេក្រង់ ដើម្បីចុះឈ្មោះ Obsidian CLI។

ប្រសិនបើអ្នកជួបបញ្ហាក្នុងការដំឡើង Obsidian CLI សូមមើល [[#ការដោះស្រាយបញ្ហា]]។

## ចាប់ផ្តើមប្រើ

Obsidian CLI អនុញ្ញាតឱ្យអ្នកដំណើរការពាក្យបញ្ជាម្តងមួយៗ ឬប្រើចំណុចប្រទាក់អ្នកប្រើក្នុងស្ថានីយ (TUI) ដែលមានជំនួយអន្តរកម្ម និងការបំពេញស្វ័យប្រវត្តិ។

> [!info] កម្មវិធី Obsidian ត្រូវតែកំពុងដំណើរការ
> ដើម្បីប្រើ Obsidian CLI កម្មវិធី Obsidian ត្រូវតែកំពុងដំណើរការ។ បើ Obsidian មិនទាន់ដំណើរការ ពាក្យបញ្ជាដំបូងដែលអ្នកដំណើរការនឹងបើក Obsidian។
>
> ចង់ធ្វើសមកាលកម្មដោយមិនប្រើកម្មវិធីកុំព្យូទ័រមែនទេ? សូមមើល [[Obsidian Headless|Obsidian Headless]]។

### ដំណើរការពាក្យបញ្ជា

ដំណើរការពាក្យបញ្ជាមួយដោយមិនបើក TUI៖

```shell
# Run the help command
obsidian help
```

### ប្រើចំណុចប្រទាក់ស្ថានីយ

បញ្ចូល `obsidian` ដើម្បីបើក TUI។ ពេលបញ្ចូលពាក្យបញ្ជាបន្ទាប់ អ្នកអាចរំលង `obsidian` បាន។

```shell
# Open the TUI, then run help
obsidian
help
```

TUI គាំទ្រការបំពេញស្វ័យប្រវត្តិ ប្រវត្តិពាក្យបញ្ជា និងការស្វែងរកថយក្រោយ។ ប្រើ `Ctrl+R` ដើម្បីស្វែងរកក្នុងប្រវត្តិពាក្យបញ្ជារបស់អ្នក។ សូមមើល [[#ផ្លូវកាត់ក្តារចុច]] សម្រាប់ផ្លូវកាត់ទាំងអស់ដែលអាចប្រើបាន។

## ឧទាហរណ៍

ខាងក្រោមនេះជាឧទាហរណ៍មួយចំនួននៃអ្វីដែលអ្នកអាចធ្វើជាមួយ Obsidian CLI។

### ការប្រើប្រាស់ប្រចាំថ្ងៃ

```shell
# Open today's daily note
obsidian daily

# Add a task to your daily note
obsidian daily:append content="- [ ] Buy groceries"

# Search your vault
obsidian search query="meeting notes"

# Read the active file
obsidian read

# List all tasks from your daily note
obsidian tasks daily

# Create a new note from a template
obsidian create name="Trip to Paris" template=Travel

# List all tags in your vault with counts
obsidian tags counts

# Compare two versions of a file
obsidian diff file=README from=1 to=3
```

### សម្រាប់អ្នកអភិវឌ្ឍន៍

អ្នកអាចប្រើ [[#ពាក្យបញ្ជាសម្រាប់អ្នកអភិវឌ្ឍន៍]] ជាច្រើន ដើម្បីអភិវឌ្ឍកម្មវិធីជំនួយ និងធីម។ ពាក្យបញ្ជាទាំងនេះអនុញ្ញាតឱ្យឧបករណ៍សរសេរកូដបែបភ្នាក់ងារធ្វើតេស្ត និងបំបាត់កំហុសដោយស្វ័យប្រវត្តិ។

```shell
# Open developer tools
obsidian devtools

# Reload a community plugin you're developing
obsidian plugin:reload id=my-plugin

# Take a screenshot of the app
obsidian dev:screenshot path=screenshot.png

# Run JavaScript in the app console
obsidian eval code="app.vault.getFiles().length"
```

## របៀបប្រើ

### ប្រើប៉ារ៉ាម៉ែត្រ និងទង់ជម្រើស

ពាក្យបញ្ជាអាចប្រើ **ប៉ារ៉ាម៉ែត្រ** និង **ទង់ជម្រើស**។ ពាក្យបញ្ជាភាគច្រើនអាចដំណើរការបានដោយគ្មានប៉ារ៉ាម៉ែត្រ ឬទង់ជម្រើស។ ប៉ារ៉ាម៉ែត្រចាំបាច់មានសម្គាល់ដោយ `required`។ ឧទាហរណ៍៖

```shell
# Create a new note using the default "Untitled" name
obsidian create
```

**ប៉ារ៉ាម៉ែត្រ** ទទួលតម្លៃ ហើយសរសេរជាទម្រង់ `parameter=value`។ បើតម្លៃមានដកឃ្លា សូមដាក់តម្លៃនោះក្នុងសញ្ញាសម្រង់៖

```shell
# Create a new note called "Note" with content "Hello world"
obsidian create name=Note content="Hello world"
```

**ទង់ជម្រើស** ជាជម្រើសបិទ/បើកដែលមិនទទួលតម្លៃ។ បញ្ចូលឈ្មោះទង់ជម្រើសដើម្បីបើកវា។ ឧទាហរណ៍ `open` និង `overwrite` ជាទង់ជម្រើស៖

```shell
# Create a note and open it
obsidian create name=Note content="Hello" open overwrite
```

សម្រាប់មាតិកាច្រើនបន្ទាត់ សូមប្រើ `\n` ដើម្បីចុះបន្ទាត់ និង `\t` ដើម្បីបញ្ចូលតួអក្សរថេប។

```bash
obsidian create name=Note content="# Title\n\nBody text"
```

### កំណត់វ៉ាល់គោលដៅ

បើថតការងារបច្ចុប្បន្នរបស់ស្ថានីយជាថតវ៉ាល់ វ៉ាល់នោះនឹងត្រូវបានប្រើតាមលំនាំដើម។ ក្នុងករណីផ្សេងទៀត វ៉ាល់ដែលកំពុងសកម្មនឹងត្រូវបានប្រើ។

ប្រើ `vault=<name>` ឬ `vault=<id>` ដើម្បីកំណត់វ៉ាល់ជាក់លាក់។ ប៉ារ៉ាម៉ែត្រនេះត្រូវតែជាប៉ារ៉ាម៉ែត្រដំបូងនៅមុខពាក្យបញ្ជារបស់អ្នក៖

```shell
obsidian vault=Notes daily
obsidian vault="My Vault" search query="test"
```

ក្នុង TUI ប្រើ `vault:open <name>` ឬ `<id>` ដើម្បីប្តូរទៅវ៉ាល់ផ្សេង។

### កំណត់ឯកសារគោលដៅ

ពាក្យបញ្ជាជាច្រើនទទួលប៉ារ៉ាម៉ែត្រ `file` និង `path` ដើម្បីកំណត់ឯកសារជាក់លាក់។ បើអ្នកមិនផ្ដល់ប៉ារ៉ាម៉ែត្រទាំងពីរនេះ ពាក្យបញ្ជានឹងប្រើឯកសារសកម្មតាមលំនាំដើម។

- `file=<name>` ស្វែងរកឯកសារតាមវិធីដូចគ្នានឹង [[តំណភ្ជាប់ផ្ទៃក្នុង|តំណភ្ជាប់ wiki]] ដោយផ្គូផ្គងឈ្មោះឯកសារ ដោយមិនចាំបាច់បញ្ជាក់ផ្លូវពេញលេញ ឬផ្នែកបន្ថែមឯកសារ។
- `path=<path>` ត្រូវការផ្លូវជាក់លាក់ចាប់ពីថតឫសនៃវ៉ាល់ ឧទាហរណ៍ `folder/note.md`។

```shell
# These are equivalent if "Recipe.md" is the only file with that name
obsidian read file=Recipe
obsidian read path="Templates/Recipe.md"
```

### ចម្លងលទ្ធផល

បន្ថែម `--copy` ទៅពាក្យបញ្ជាណាមួយ ដើម្បីចម្លងលទ្ធផលទៅឃ្លីបបត៖

```shell
read --copy
search query="TODO" --copy
```


## ពាក្យបញ្ជាទូទៅ

### `help`

បង្ហាញបញ្ជីពាក្យបញ្ជាទាំងអស់ដែលអាចប្រើបាន។

| ប៉ារ៉ាម៉ែត្រ | សេចក្ដីពិពណ៌នា |
| ----------- | --------------------------------- |
| `<command>` | បង្ហាញជំនួយសម្រាប់ពាក្យបញ្ជាជាក់លាក់មួយ។ |

### `version`

បង្ហាញកំណែ Obsidian។

### `reload`

ផ្ទុកបង្អួចកម្មវិធីឡើងវិញ។

### `restart`

ចាប់ផ្តើមកម្មវិធីឡើងវិញ។


## មូលដ្ឋាន

ពាក្យបញ្ជាសម្រាប់ [[ការណែនាំអំពី Bases|មូលដ្ឋាន]]។

### `bases`

រាយឯកសារ `.base` ទាំងអស់ក្នុងវ៉ាល់។

### `base:views`

រាយទិដ្ឋភាពក្នុងឯកសារមូលដ្ឋានបច្ចុប្បន្ន។

### `base:create`

បង្កើតធាតុថ្មីក្នុងមូលដ្ឋាន។ បើមិនបានបញ្ជាក់ឯកសារ ពាក្យបញ្ជានេះប្រើទិដ្ឋភាពមូលដ្ឋានដែលកំពុងសកម្មតាមលំនាំដើម។

```bash
file=<name>        # base file name
path=<path>        # base file path
view=<name>        # view name
name=<name>        # new file name
content=<text>     # initial content

open               # open file after creating
newtab             # open in new tab
```

### `base:query`

ស្វែងរកទិន្នន័យក្នុងមូលដ្ឋាន ហើយបង្ហាញលទ្ធផល។

```bash
file=<name>                    # base file name
path=<path>                    # base file path
view=<name>                    # view name to query
format=json|csv|tsv|md|paths   # output format (default: json)
```

## ចំណាំ

ពាក្យបញ្ជាសម្រាប់ [[កំណត់ត្រា]]។

### `bookmarks`

រាយចំណាំ។

```bash
total              # return bookmark count
verbose            # include bookmark types
format=json|tsv|csv  # output format (default: tsv)
```

### `bookmark`

បន្ថែមចំណាំ។

```bash
file=<path>        # file to bookmark
subpath=<subpath>  # subpath (heading or block) within file
folder=<path>      # folder to bookmark
search=<query>     # search query to bookmark
url=<url>          # URL to bookmark
title=<title>      # bookmark title
```

## ក្ដារលាយពាក្យបញ្ជា

ពាក្យបញ្ជាសម្រាប់ [[ក្ដារលាយពាក្យបញ្ជា]] និង [[ផ្លូវកាត់ក្តារចុច]]។ ពាក្យបញ្ជាទាំងនេះគ្របដណ្តប់លើពាក្យបញ្ជាទាំងអស់ដែលកម្មវិធីជំនួយបានចុះឈ្មោះ។

### `commands`

រាយ ID នៃពាក្យបញ្ជាដែលអាចប្រើបាន។

```bash
filter=<prefix>    # filter by ID prefix
```

### `command`

អនុវត្តពាក្យបញ្ជា Obsidian មួយ។

```bash
id=<command-id>    # (required) command ID to execute
```

### `hotkeys`

រាយផ្លូវកាត់ក្តារចុចសម្រាប់ពាក្យបញ្ជាទាំងអស់។

```bash
total              # return hotkey count
verbose            # show if hotkey is custom
format=json|tsv|csv  # output format (default: tsv)
```

### `hotkey`

បង្ហាញផ្លូវកាត់ក្តារចុចរបស់ពាក្យបញ្ជាមួយ។

```bash
id=<command-id>    # (required) command ID

verbose            # show if custom or default
```

## កំណត់ចំណាំប្រចាំថ្ងៃ

ពាក្យបញ្ជាសម្រាប់ [[កំណត់ចំណាំប្រចាំថ្ងៃ]]។

### `daily`

បើកកំណត់ចំណាំប្រចាំថ្ងៃ។

```bash
paneType=tab|split|window    # pane type to open in
```

### `daily:path`

បង្ហាញផ្លូវរបស់កំណត់ចំណាំប្រចាំថ្ងៃ។ ពាក្យបញ្ជានេះបង្ហាញផ្លូវដែលគ្រោងនឹងប្រើ ទោះបីឯកសារមិនទាន់ត្រូវបានបង្កើតក៏ដោយ។

### `daily:read`

អានមាតិកានៃកំណត់ចំណាំប្រចាំថ្ងៃ។

### `daily:append`

បន្ថែមមាតិកានៅខាងចុងកំណត់ចំណាំប្រចាំថ្ងៃ។

```bash
content=<text>     # (required) content to append
heading=<name>     # target heading section
paneType=tab|split|window    # pane type to open in

inline             # append without newline
open               # open file after adding
```

### `daily:prepend`

បន្ថែមមាតិកានៅខាងដើមកំណត់ចំណាំប្រចាំថ្ងៃ។

```bash
content=<text>     # (required) content to prepend
heading=<name>     # target heading section
paneType=tab|split|window    # pane type to open in

inline             # prepend without newline
open               # open file after adding
```

## ប្រវត្តិឯកសារ

### `diff`

រាយ ឬប្រៀបធៀបកំណែពី [[ការស្តារឯកសារឡើងវិញ]] ក្នុងឧបករណ៍ និងពី [[ការណែនាំអំពី Obsidian Sync|Obsidian Sync]]។ កំណែត្រូវបានដាក់លេខរៀងពីថ្មីបំផុតទៅចាស់បំផុត។

```bash
file=<name>          # file name
path=<path>          # file path
from=<n>             # version number to diff from
to=<n>               # version number to diff to
filter=local|sync    # filter by version source
```

**ឧទាហរណ៍៖**

```shell
# List all versions of the active file
diff

# List all versions of a specific file
diff file=Recipe

# Compare the latest version to the current file
diff file=Recipe from=1

# Compare two versions
diff file=Recipe from=2 to=1

# Only show Sync versions
diff filter=sync
```

### `history`

រាយតែកំណែពី [[ការស្តារឯកសារឡើងវិញ]]។ សម្រាប់ពាក្យបញ្ជាដែលមានមុខងារដូចគ្នាក្នុង Obsidian Sync សូមមើល [[#សមកាលកម្ម|sync:history]]។

```bash
file=<name>        # file name
path=<path>        # file path
```

### `history:list`

រាយឯកសារទាំងអស់ដែលមានប្រវត្តិក្នុងឧបករណ៍។

### `history:read`

អានកំណែមួយពីប្រវត្តិក្នុងឧបករណ៍។

```bash
file=<name>        # file name
path=<path>        # file path
version=<n>        # version number (default: 1)
```

### `history:restore`

ស្ដារកំណែមួយពីប្រវត្តិក្នុងឧបករណ៍ឡើងវិញ។

```bash
file=<name>        # file name
path=<path>        # file path
version=<n>        # (required) version number
```

### `history:open`

បើកការស្តារឯកសារឡើងវិញ។

```bash
file=<name>        # file name
path=<path>        # file path
```

## ឯកសារ និងថត

### `file`

បង្ហាញព័ត៌មានអំពីឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
```

ឧទាហរណ៍៖

```
path       Notes/Recipe.md
name       Recipe
extension  md
size       1024
created    1700000000000
modified   1700001000000
```

### `files`

រាយឯកសារក្នុងវ៉ាល់។

```bash
folder=<path>      # filter by folder
ext=<extension>    # filter by extension

total              # return file count
```

### `folder`

បង្ហាញព័ត៌មានអំពីថត។

```bash
path=<path>              # (required) folder path
info=files|folders|size  # return specific info only
```

### `folders`

រាយថតក្នុងវ៉ាល់។

```bash
folder=<path>      # filter by parent folder

total              # return folder count
```

### `open`

បើកឯកសារ។

```bash
file=<name>        # file name
path=<path>        # file path

newtab             # open in new tab
```

### `create`

បង្កើតឯកសារ ឬសរសេរជាន់លើឯកសារដែលមានស្រាប់។

```bash
name=<name>        # file name
path=<path>        # file path
content=<text>     # initial content
template=<name>    # template to use

overwrite          # overwrite if file exists
open               # open file after creating
newtab             # open in new tab
```

### `read`

អានមាតិកាឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
```

### `append`

បន្ថែមមាតិកានៅខាងចុងឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
content=<text>     # (required) content to append
heading=<name>     # target heading section

inline             # append without newline
```

### `prepend`

បន្ថែមមាតិកានៅដើមឯកសារ បន្ទាប់ពីទិន្នន័យមេតាដើមឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
content=<text>     # (required) content to prepend
heading=<name>     # target heading section

inline             # prepend without newline
```

### `move`

ផ្លាស់ទី ឬប្តូរឈ្មោះឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។ ពាក្យបញ្ជានេះនឹងអាប់ដេត [[តំណភ្ជាប់ផ្ទៃក្នុង]] ដោយស្វ័យប្រវត្តិ បើអ្នកបានបើកជម្រើសនេះក្នុង [[ការកំណត់#អាប់ដេតតំណខាងក្នុងដោយស្វ័យប្រវត្តិ|ការកំណត់វ៉ាល់]]។

```bash
file=<name>        # file name
path=<path>        # file path
to=<path>          # (required) destination folder or path
```

### `rename`

ប្តូរឈ្មោះឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។ បើអ្នកមិនបញ្ចូលផ្នែកបន្ថែមឯកសារក្នុងឈ្មោះថ្មី ផ្នែកបន្ថែមចាស់នឹងត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិ។ ប្រើ [[#`move`|move]] ដើម្បីប្តូរឈ្មោះ និងផ្លាស់ទីឯកសារក្នុងពេលតែមួយ។ ពាក្យបញ្ជានេះនឹងអាប់ដេត [[តំណភ្ជាប់ផ្ទៃក្នុង]] ដោយស្វ័យប្រវត្តិ បើអ្នកបានបើកជម្រើសនេះក្នុង [[ការកំណត់#អាប់ដេតតំណខាងក្នុងដោយស្វ័យប្រវត្តិ|ការកំណត់វ៉ាល់]]។

```bash
file=<name>        # file name
path=<path>        # file path
name=<name>        # (required) new file name
```

### `delete`

លុបឯកសារ។ តាមលំនាំដើម ពាក្យបញ្ជានេះផ្លាស់ទីឯកសារសកម្មទៅធុងសំរាម។

```bash
file=<name>        # file name
path=<path>        # file path

permanent          # skip trash, delete permanently
```

## តំណភ្ជាប់

ពាក្យបញ្ជាសម្រាប់ [[តំណភ្ជាប់ខាងក្រោយ]] និង [[តំណភ្ជាប់ចេញ]]។

### `backlinks`

រាយតំណភ្ជាប់ខាងក្រោយទៅឯកសារមួយ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # target file name
path=<path>        # target file path

counts             # include link counts
total              # return backlink count
format=json|tsv|csv  # output format (default: tsv)
```

### `links`

រាយតំណភ្ជាប់ចេញពីឯកសារមួយ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path

total              # return link count
```

### `unresolved`

រាយតំណភ្ជាប់ដែលរកគោលដៅមិនឃើញក្នុងវ៉ាល់។

```bash
total              # return unresolved link count
counts             # include link counts
verbose            # include source files
format=json|tsv|csv  # output format (default: tsv)
```

### `orphans`

រាយឯកសារដែលគ្មានតំណភ្ជាប់ចូល។

```bash
total              # return orphan count
```

### `deadends`

រាយឯកសារដែលគ្មានតំណភ្ជាប់ចេញ។

```bash
total              # return dead-end count
```

## គ្រោង

ពាក្យបញ្ជាសម្រាប់ [[គ្រោង]]។

### `outline`

បង្ហាញចំណងជើងក្នុងឯកសារបច្ចុប្បន្ន។

```bash
file=<name>        # file name
path=<path>        # file path
format=tree|md|json  # output format (default: tree)

total              # return heading count
```

## កម្មវិធីជំនួយ

ពាក្យបញ្ជាសម្រាប់ [[កម្មវិធីជំនួយចម្បង]] និង [[កម្មវិធីជំនួយសហគមន៍]]។

### `plugins`

រាយកម្មវិធីជំនួយដែលបានដំឡើង។

```bash
filter=core|community  # filter by plugin type

versions               # include version numbers
format=json|tsv|csv    # output format (default: tsv)
```

### `plugins:enabled`

រាយកម្មវិធីជំនួយដែលបានបើក។

```bash
filter=core|community  # filter by plugin type

versions               # include version numbers
format=json|tsv|csv    # output format (default: tsv)
```

### `plugins:restrict`

បិទ/បើករបៀបដាក់កម្រិត ឬពិនិត្យស្ថានភាពរបស់វា។

```bash
on                 # enable restricted mode
off                # disable restricted mode
```

### `plugin`

បង្ហាញព័ត៌មានអំពីកម្មវិធីជំនួយ។

```bash
id=<plugin-id>     # (required) plugin ID
```

### `plugin:enable`

បើកដំណើរការកម្មវិធីជំនួយ។

```bash
id=<id>                # (required) plugin ID
filter=core|community  # plugin type
```

### `plugin:disable`

បិទដំណើរការកម្មវិធីជំនួយ។

```bash
id=<id>                # (required) plugin ID
filter=core|community  # plugin type
```

### `plugin:install`

ដំឡើងកម្មវិធីជំនួយសហគមន៍។

```bash
id=<id>            # (required) plugin ID

enable             # enable after install
```

### `plugin:uninstall`

លុបការដំឡើងកម្មវិធីជំនួយសហគមន៍។

```bash
id=<id>            # (required) plugin ID
```

### `plugin:reload`

ផ្ទុកកម្មវិធីជំនួយឡើងវិញ (សម្រាប់អ្នកអភិវឌ្ឍន៍)។

```bash
id=<id>            # (required) plugin ID
```

## លក្ខណៈសម្បត្តិ

ពាក្យបញ្ជាទាក់ទងនឹង [[លក្ខណៈសម្បត្តិ]]។

### `aliases`

រាយឈ្មោះជំនួសក្នុងវ៉ាល់។ ប្រើ `active` ឬ `file`/`path` ដើម្បីបង្ហាញឈ្មោះជំនួសរបស់ឯកសារជាក់លាក់មួយ។

```bash
file=<name>        # file name
path=<path>        # file path

total              # return alias count
verbose            # include file paths
active             # show aliases for active file
```

### `properties`

រាយលក្ខណៈសម្បត្តិក្នុងវ៉ាល់។ ប្រើ `active` ឬ `file`/`path` ដើម្បីបង្ហាញលក្ខណៈសម្បត្តិរបស់ឯកសារជាក់លាក់មួយ។

```bash
file=<name>        # show properties for file
path=<path>        # show properties for path
name=<name>        # get specific property count
sort=count         # sort by count (default: name)
format=yaml|json|tsv  # output format (default: yaml)

total              # return property count
counts             # include occurrence counts
active             # show properties for active file
```

### `property:set`

កំណត់លក្ខណៈសម្បត្តិក្នុងឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
name=<name>                                    # (required) property name
value=<value>                                  # (required) property value
type=text|list|number|checkbox|date|datetime   # property type
file=<name>                                    # file name
path=<path>                                    # file path
```

### `property:remove`

ដកលក្ខណៈសម្បត្តិចេញពីឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
name=<name>        # (required) property name
file=<name>        # file name
path=<path>        # file path
```

### `property:read`

អានតម្លៃនៃលក្ខណៈសម្បត្តិក្នុងឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
name=<name>        # (required) property name
file=<name>        # file name
path=<path>        # file path
```

## ការផ្សាយ

ពាក្យបញ្ជាសម្រាប់ [[ការណែនាំអំពី Obsidian Publish|Obsidian Publish]]។

### `publish:site`

បង្ហាញព័ត៌មានអំពីគេហទំព័រដែលបានផ្សាយ (slug និង URL)។

### `publish:list`

រាយឯកសារដែលបានផ្សាយ។

```bash
total              # return published file count
```

### `publish:status`

រាយការផ្លាស់ប្តូរសម្រាប់ការផ្សាយ។

```bash
total              # return change count
new                # show new files only
changed            # show changed files only
deleted            # show deleted files only
```

### `publish:add`

ផ្សាយឯកសារមួយ ឬឯកសារទាំងអស់ដែលបានផ្លាស់ប្តូរ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path

changed            # publish all changed files
```

### `publish:remove`

ដកឯកសារចេញពីការផ្សាយ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
```

### `publish:open`

បើកឯកសារនៅលើគេហទំព័រដែលបានផ្សាយ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
```

## កំណត់ចំណាំចៃដន្យ

ពាក្យបញ្ជាសម្រាប់ [[កំណត់ចំណាំចៃដន្យ]]។

### `random`

បើកកំណត់ចំណាំចៃដន្យមួយ។

```bash
folder=<path>      # limit to folder

newtab             # open in new tab
```

### `random:read`

អានកំណត់ចំណាំចៃដន្យមួយ រួមទាំងផ្លូវឯកសារ។

```bash
folder=<path>      # limit to folder
```

## ស្វែងរក

ពាក្យបញ្ជាសម្រាប់ [[ស្វែងរក]]។

### `search`

ស្វែងរកអត្ថបទក្នុងវ៉ាល់ ហើយបង្ហាញផ្លូវឯកសារដែលត្រូវគ្នា។

```bash
query=<text>       # (required) search query
path=<folder>      # limit to folder
limit=<n>          # max files
format=text|json   # output format (default: text)

total              # return match count
case               # case sensitive
```

### `search:context`

ស្វែងរក និងបង្ហាញបន្ទាត់ដែលត្រូវគ្នា។ លទ្ធផលមានទម្រង់ `path:line: text` ដូច `grep`។

```bash
query=<text>       # (required) search query
path=<folder>      # limit to folder
limit=<n>          # max files
format=text|json   # output format (default: text)

case               # case sensitive
```

### `search:open`

បើកទិដ្ឋភាពស្វែងរក។

```bash
query=<text>       # initial search query
```

## សមកាលកម្ម

ពាក្យបញ្ជាសម្រាប់ [[ការណែនាំអំពី Obsidian Sync|Obsidian Sync]]។

> [!tip] ធ្វើសមកាលកម្មដោយមិនប្រើកម្មវិធីកុំព្យូទ័រ
> ពាក្យបញ្ជាទាំងនេះគ្រប់គ្រងការធ្វើសមកាលកម្មក្នុងកម្មវិធី Obsidian ដែលកំពុងដំណើរការ។ ដើម្បីធ្វើសមកាលកម្មវ៉ាល់ពីបន្ទាត់ពាក្យបញ្ជាដោយមិនប្រើកម្មវិធីកុំព្យូទ័រ សូមមើល [[Sync គ្មានក្បាល]]។

### `sync`

ផ្អាក ឬបន្តសមកាលកម្ម។

```bash
on                 # resume sync
off                # pause sync
```

### `sync:status`

បង្ហាញស្ថានភាពសមកាលកម្ម និងព័ត៌មានអំពីការប្រើប្រាស់។

### `sync:history`

រាយប្រវត្តិកំណែសមកាលកម្មរបស់ឯកសារ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path

total              # return version count
```

### `sync:read`

អានកំណែដែលបានធ្វើសមកាលកម្ម (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
version=<n>        # (required) version number
```

### `sync:restore`

ស្ដារកំណែដែលបានធ្វើសមកាលកម្មឡើងវិញ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
version=<n>        # (required) version number
```

### `sync:open`

បើកប្រវត្តិសមកាលកម្ម (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path
```

### `sync:deleted`

រាយឯកសារដែលបានលុបក្នុង Obsidian Sync។

```bash
total              # return deleted file count
```

## ស្លាក

ពាក្យបញ្ជាសម្រាប់ [[ស្លាក]]។

### `tags`

រាយស្លាកក្នុងវ៉ាល់។ ប្រើ `active` ឬ `file`/`path` ដើម្បីបង្ហាញស្លាករបស់ឯកសារជាក់លាក់មួយ។

```bash
file=<name>        # file name
path=<path>        # file path
sort=count         # sort by count (default: name)

total              # return tag count
counts             # include tag counts
format=json|tsv|csv  # output format (default: tsv)
active             # show tags for active file
```

### `tag`

បង្ហាញព័ត៌មានអំពីស្លាក។

```bash
name=<tag>         # (required) tag name

total              # return occurrence count
verbose            # include file list and count
```

## កិច្ចការ

ពាក្យបញ្ជាសម្រាប់គ្រប់គ្រងកិច្ចការ។

### `tasks`

រាយកិច្ចការក្នុងវ៉ាល់។ ប្រើ `active` ឬ `file`/`path` ដើម្បីបង្ហាញកិច្ចការក្នុងឯកសារជាក់លាក់មួយ។

```bash
file=<name>        # filter by file name
path=<path>        # filter by file path
status="<char>"    # filter by status character

total              # return task count
done               # show completed tasks
todo               # show incomplete tasks
verbose            # group by file with line numbers
format=json|tsv|csv  # output format (default: text)
active             # show tasks for active file
daily              # show tasks from daily note
```

**ឧទាហរណ៍៖**

```bash
# List all tasks in the vault
tasks

# List incomplete tasks in the vault
tasks todo

# List completed tasks from a specific file
tasks file=Recipe done

# List tasks from today's daily note
tasks daily

# Count tasks in daily note
tasks daily total

# List tasks with file paths and line numbers
tasks verbose

# Filter by custom status (quote special chars)
tasks 'status=?'
```

### `task`

បង្ហាញ ឬអាប់ដេតកិច្ចការមួយ។

```bash
ref=<path:line>    # task reference (path:line)
file=<name>        # file name
path=<path>        # file path
line=<n>           # line number
status="<char>"    # set status character

toggle             # toggle task status
daily              # daily note
done               # mark as done
todo               # mark as todo
```

**ឧទាហរណ៍៖**

```bash
# Show task info
task file=Recipe line=8
task ref="Recipe.md:8"

# Toggle task completion
task ref="Recipe.md:8" toggle

# Toggle task in daily note
task daily line=3 toggle

# Set task status
task file=Recipe line=8 done      # → [x]
task file=Recipe line=8 todo      # → [ ]
task file=Recipe line=8 status=-  # → [-]
task daily line=3 done            # Mark daily note task as done
```


## ពុម្ព

ពាក្យបញ្ជាសម្រាប់ [[Plugins/ពុម្ព|ពុម្ព]]។

### `templates`

រាយពុម្ព។

```bash
total              # return template count
```

### `template:read`

អានមាតិកាពុម្ព។

```bash
name=<template>    # (required) template name
title=<title>      # title for variable resolution

resolve            # resolve template variables
```

### `template:insert`

បញ្ចូលពុម្ពទៅក្នុងឯកសារសកម្ម។

```bash
name=<template>    # (required) template name
```

**កំណត់ចំណាំ៖**

- ជម្រើស `resolve` បំពេញតម្លៃឱ្យអថេរ `{{date}}`, `{{time}}` និង `{{title}}`។
- ប្រើ `create path=<path> template=<name>` ដើម្បីបង្កើតឯកសារពីពុម្ព។

## ធីម និងស្នីប៉ែត

ពាក្យបញ្ជាសម្រាប់ [[រូបរាង]] និង [[ស្នីប៉ែត CSS]]។

### `themes`

រាយធីមដែលបានដំឡើង។

```bash
versions           # include version numbers
```

### `theme`

បង្ហាញធីមសកម្ម ឬព័ត៌មានអំពីធីម។

```bash
name=<name>        # theme name for details
```

### `theme:set`

កំណត់ធីមសកម្ម។

```bash
name=<name>        # (required) theme name (empty for default)
```

### `theme:install`

ដំឡើងធីមសហគមន៍។

```bash
name=<name>        # (required) theme name

enable             # activate after install
```

### `theme:uninstall`

លុបការដំឡើងធីម។

```bash
name=<name>        # (required) theme name
```

### `snippets`

រាយស្នីប៉ែត CSS ដែលបានដំឡើង។

### `snippets:enabled`

រាយស្នីប៉ែត CSS ដែលបានបើក។

### `snippet:enable`

បើកដំណើរការស្នីប៉ែត CSS។

```bash
name=<name>        # (required) snippet name
```

### `snippet:disable`

បិទដំណើរការស្នីប៉ែត CSS។

```bash
name=<name>        # (required) snippet name
```

## កំណត់ចំណាំតែមួយគត់

ពាក្យបញ្ជាសម្រាប់ [[អ្នកបង្កើតកំណត់ចំណាំពិសេស]]។

### `unique`

បង្កើតកំណត់ចំណាំតែមួយគត់។

```bash
name=<text>        # note name
content=<text>     # initial content
paneType=tab|split|window    # pane type to open in

open               # open file after creating
```

## វ៉ាល់

### `vault`

បង្ហាញព័ត៌មានអំពីវ៉ាល់។

```bash
info=name|path|files|folders|size  # return specific info only
```

### `vaults`

រាយវ៉ាល់ដែល Obsidian ស្គាល់។

```bash
total              # return vault count
verbose            # include vault paths
```

### `vault:open`

ប្តូរទៅវ៉ាល់ផ្សេង (ប្រើបានតែក្នុង TUI)។

```bash
name=<name>        # (required) vault name
```

## កម្មវិធីមើលវេប

ពាក្យបញ្ជាសម្រាប់ [[កម្មវិធីមើលវេប]]។

### `web`

បើក URL ក្នុងកម្មវិធីមើលវេប។

```bash
url=<url>          # (required) URL to open

newtab             # open in new tab
```

## រាប់​ពាក្យ

ពាក្យបញ្ជាសម្រាប់ [[រាប់​ពាក្យ]]។

### `wordcount`

រាប់ពាក្យ និងតួអក្សរ (លំនាំដើមគឺឯកសារសកម្ម)។

```bash
file=<name>        # file name
path=<path>        # file path

words              # return word count only
characters         # return character count only
```

## កន្លែងការងារ

ពាក្យបញ្ជាសម្រាប់ [[កន្លែងធ្វើការ|កន្លែងការងារ]] និងកម្មវិធីជំនួយ [[កន្លែងធ្វើការ|កន្លែងការងារ]]។

### `workspace`

បង្ហាញរចនាសម្ព័ន្ធមែកធាងនៃកន្លែងការងារ។

```bash
ids                # include workspace item IDs
```

### `workspaces`

រាយកន្លែងការងារដែលបានរក្សាទុក។

```bash
total              # return workspace count
```

### `workspace:save`

រក្សាទុកប្លង់បច្ចុប្បន្នជាកន្លែងការងារ។

```bash
name=<name>        # workspace name
```

### `workspace:load`

ផ្ទុកកន្លែងការងារដែលបានរក្សាទុក។

```bash
name=<name>        # (required) workspace name
```

### `workspace:delete`

លុបកន្លែងការងារដែលបានរក្សាទុក។

```bash
name=<name>        # (required) workspace name
```

### `tabs`

រាយផ្ទាំងដែលកំពុងបើក។

```bash
ids                # include tab IDs
```

### `tab:open`

បើកផ្ទាំងថ្មី។

```bash
group=<id>         # tab group ID
file=<path>        # file to open
view=<type>        # view type to open
```

### `recents`

រាយឯកសារដែលបានបើកថ្មីៗ។

```bash
total              # return recent file count
```

## ពាក្យបញ្ជាសម្រាប់អ្នកអភិវឌ្ឍន៍

ពាក្យបញ្ជាសម្រាប់ជួយអ្នកអភិវឌ្ឍ [[កម្មវិធីជំនួយសហគមន៍]] និង [[រូបរាង|ធីម]]។ ស្វែង​យល់​បន្ថែមក្នុង [ឯកសារសម្រាប់អ្នកអភិវឌ្ឍន៍ Obsidian](https://docs.obsidian.md)។

### `devtools`

បិទ/បើកឧបករណ៍អភិវឌ្ឍន៍ Electron។

### `dev:debug`

ភ្ជាប់ ឬផ្ដាច់ឧបករណ៍បំបាត់កំហុស Chrome DevTools Protocol។

```bash
on                 # attach debugger
off                # detach debugger
```

### `dev:cdp`

ដំណើរការពាក្យបញ្ជា Chrome DevTools Protocol។

```bash
method=<CDP.method>  # (required) CDP method to call
params=<json>        # method parameters as JSON
```

### `dev:errors`

បង្ហាញកំហុស JavaScript ដែលបានចាប់យក។

```bash
clear              # clear the error buffer
```

### `dev:screenshot`

ថតរូបអេក្រង់ (ផ្ដល់លទ្ធផលជារូបភាព PNG ដែលបានអ៊ិនកូដជា base64)។

```bash
path=<filename>    # output file path
```

### `dev:console`

បង្ហាញសារកុងសូលដែលបានចាប់យក។

```bash
limit=<n>                        # max messages to show (default 50)
level=log|warn|error|info|debug  # filter by log level

clear                            # clear the console buffer
```

### `dev:css`

ពិនិត្យ CSS និងបង្ហាញទីតាំងកូដប្រភព។

```bash
selector=<css>     # (required) CSS selector
prop=<name>        # filter by property name
```

### `dev:dom`

ស្វែងរកធាតុ DOM។

```bash
selector=<css>     # (required) CSS selector
attr=<name>        # get attribute value
css=<prop>         # get CSS property value

total              # return element count
text               # return text content
inner              # return innerHTML instead of outerHTML
all                # return all matches instead of first
```

### `dev:mobile`

បិទ/បើកការត្រាប់តាមឧបករណ៍ចល័ត។

```bash
on                 # enable mobile emulation
off                # disable mobile emulation
```

### `eval`

អនុវត្តកូដ JavaScript ហើយបង្ហាញលទ្ធផល។

```bash
code=<javascript>  # (required) JavaScript code to execute
```

## ផ្លូវកាត់ក្តារចុច

ផ្លូវកាត់ទាំងនេះអាចប្រើបានក្នុង [[#ប្រើចំណុចប្រទាក់ស្ថានីយ|TUI]]។

### ការរុករក

| សកម្មភាព | ផ្លូវកាត់ |
| ----------------------------------------------------- | -------------- |
| ផ្លាស់ទីទស្សន៍ទ្រនិចទៅឆ្វេង | `←` / `Ctrl+B` |
| ផ្លាស់ទីទស្សន៍ទ្រនិចទៅស្តាំ (ទទួលយកការណែនាំនៅចុងបន្ទាត់) | `→` / `Ctrl+F` |
| លោតទៅដើមបន្ទាត់ | `Ctrl+A` |
| លោតទៅចុងបន្ទាត់ | `Ctrl+E` |
| ថយក្រោយមួយពាក្យ | `Alt+B` |
| ទៅមុខមួយពាក្យ | `Alt+F` |

### ការកែសម្រួល

| សកម្មភាព | ផ្លូវកាត់ |
| ----------------------- | -------------------------- |
| លុបពីទស្សន៍ទ្រនិចទៅដើមបន្ទាត់ | `Ctrl+U` |
| លុបពីទស្សន៍ទ្រនិចទៅចុងបន្ទាត់ | `Ctrl+K` |
| លុបពាក្យមុន | `Ctrl+W` / `Alt+Backspace` |

### ការបំពេញស្វ័យប្រវត្តិ

| សកម្មភាព | ផ្លូវកាត់ |
| -------------------------------------------------- | ----------- |
| ចូលរបៀបបង្ហាញការណែនាំ / ទទួលយកការណែនាំដែលបានជ្រើសរើស | `Tab` |
| ចេញពីរបៀបបង្ហាញការណែនាំ | `Shift+Tab` |
| ចូលរបៀបបង្ហាញការណែនាំ (ពេលវាលបញ្ចូលនៅទទេ) | `↓` |
| ទទួលយកការណែនាំដំបូង ឬការណែនាំដែលបានជ្រើសរើស (នៅចុងបន្ទាត់) | `→` |

### ប្រវត្តិ

| សកម្មភាព | ផ្លូវកាត់ |
| ---------------------------------------------------------- | -------------- |
| ទៅកាន់ធាតុមុនក្នុងប្រវត្តិ / រុករកឡើងលើក្នុងបញ្ជីការណែនាំ | `↑` / `Ctrl+P` |
| ទៅកាន់ធាតុបន្ទាប់ក្នុងប្រវត្តិ / រុករកចុះក្រោមក្នុងបញ្ជីការណែនាំ | `↓` / `Ctrl+N` |
| ស្វែងរកថយក្រោយក្នុងប្រវត្តិ (វាយអត្ថបទដើម្បីត្រង ហើយចុច `Ctrl+R` ម្ដងទៀតដើម្បីបន្តទៅលទ្ធផលបន្ទាប់) | `Ctrl+R` |

### ផ្សេងទៀត

| សកម្មភាព | ផ្លូវកាត់ |
| ------------------------------------------------------ | ------------------- |
| អនុវត្តពាក្យបញ្ជា ឬទទួលយកការណែនាំ | `Enter` |
| មិនធ្វើការបំពេញស្វ័យប្រវត្តិវិញ / ចេញពីរបៀបបង្ហាញការណែនាំ / ជម្រះអត្ថបទដែលបានបញ្ចូល | `Escape` |
| ជម្រះអេក្រង់ | `Ctrl+L` |
| ចេញ | `Ctrl+C` / `Ctrl+D` |

## ការដោះស្រាយបញ្ហា

ប្រសិនបើអ្នកជួបបញ្ហាក្នុងការដំណើរការ Obsidian CLI៖

- សូមប្រាកដថាអ្នកកំពុងប្រើ [[អាប់ដេត Obsidian|កំណែកម្មវិធីដំឡើង Obsidian]] ចុងក្រោយបំផុត (1.12.7 ឬថ្មីជាងនេះ)។
- បើអ្នកទើបអាប់ដេត Obsidian ពីកំណែចាស់ សូមបិទការកំណត់ CLI រួចបើកវាឡើងវិញ ហើយអនុញ្ញាតឱ្យ Obsidian ចុះឈ្មោះក្នុង PATH ដោយស្វ័យប្រវត្តិ។
- ចាប់ផ្តើមស្ថានីយរបស់អ្នកឡើងវិញបន្ទាប់ពីចុះឈ្មោះ CLI ដើម្បីឱ្យការផ្លាស់ប្តូរ PATH មានប្រសិទ្ធភាព។
- Obsidian ត្រូវតែកំពុងដំណើរការ។ CLI ភ្ជាប់ទៅកម្មវិធី Obsidian ដែលកំពុងដំណើរការ។

### Windows

Windows ប្រើកម្មវិធីបញ្ជូនបន្តសម្រាប់ស្ថានីយ ដើម្បីភ្ជាប់ Obsidian ទៅ `stdin` និង `stdout` ឱ្យបានត្រឹមត្រូវ។ កម្មវិធីបញ្ជូនបន្តនេះចាំបាច់ ព្រោះតាមធម្មតា Obsidian ដំណើរការជាកម្មវិធីដែលមានចំណុចប្រទាក់ក្រាហ្វិក ហើយទម្រង់ដំណើរការនេះមិនឆបគ្នានឹងការបញ្ចេញលទ្ធផលទៅស្ថានីយលើ Windows ទេ។ ពេលអ្នកដំឡើង Obsidian 1.12.7 ឬថ្មីជាងនេះ កម្មវិធីបញ្ជូនបន្ត `Obsidian.com` នឹងត្រូវបានបន្ថែមទៅក្នុងថតដែលអ្នកបានដំឡើងឯកសារ `Obsidian.exe`។

ការចុះឈ្មោះ CLI បន្ថែម Obsidian ទៅក្នុងអថេរ PATH របស់អ្នកប្រើ។ ការផ្លាស់ប្តូរនេះមានប្រសិទ្ធភាពបន្ទាប់ពីអ្នកចាប់ផ្តើមស្ថានីយឡើងវិញ។

### macOS

ការចុះឈ្មោះ CLI បង្កើតតំណភ្ជាប់និមិត្តសញ្ញានៅ `/usr/local/bin/obsidian` ដែលចង្អុលទៅឯកសារប្រតិបត្តិ CLI នៅក្នុងកញ្ចប់កម្មវិធី។ សកម្មភាពនេះត្រូវការសិទ្ធិអ្នកគ្រប់គ្រង ហើយប្រព័ន្ធនឹងបង្ហាញប្រអប់ស្នើសុំសិទ្ធិ។

ពិនិត្យថាតំណភ្ជាប់និមិត្តសញ្ញាមាន និងចង្អុលទៅឯកសារប្រតិបត្តិត្រឹមត្រូវ៖

```
ls -l /usr/local/bin/obsidian
```

បើគ្មានតំណភ្ជាប់និមិត្តសញ្ញា សូមបង្កើតវាដោយដៃ៖

```
sudo ln -sf /Applications/Obsidian.app/Contents/MacOS/obsidian-cli /usr/local/bin/obsidian
```

> [!note] បើអ្នកធ្លាប់ចុះឈ្មោះ CLI ដោយប្រើ Obsidian កំណែចាស់ ធាតុ PATH ចាស់អាចនៅសល់ក្នុង `~/.zprofile`។ ដំណើរការចុះឈ្មោះថ្មីដកធាតុនេះដោយស្វ័យប្រវត្តិ។ បើវានៅសល់ អ្នកអាចលុបបន្ទាត់ដែលចាប់ផ្តើមដោយ `# Added by Obsidian` ចេញពី `~/.zprofile` ដោយសុវត្ថិភាព។

### Linux

ការចុះឈ្មោះ CLI ចម្លងឯកសារប្រតិបត្តិ CLI ទៅ `~/.local/bin/obsidian`។ វិធីនេះចាំបាច់ ព្រោះវិធីដំឡើងមួយចំនួនលើ Linux ដំណើរការពីថតបណ្ដោះអាសន្ន ដែលតំណភ្ជាប់និមិត្តសញ្ញាមិនអាចចង្អុលទៅបានជាអចិន្ត្រៃយ៍។

សូមប្រាកដថា `~/.local/bin` មានក្នុង PATH របស់អ្នក។ បើមិនទាន់មានទេ សូមបន្ថែមបន្ទាត់ខាងក្រោមទៅ `~/.bashrc` ឬ `~/.zshrc` របស់អ្នក៖

```
export PATH="$PATH:$HOME/.local/bin"
```

ពិនិត្យថាឯកសារប្រតិបត្តិមាន៖

```
ls -l ~/.local/bin/obsidian
```

បើគ្មានឯកសារប្រតិបត្តិ សូមចម្លងវាដោយដៃពីថតដំឡើង Obsidian៖

```
cp /path/to/Obsidian/obsidian-cli ~/.local/bin/obsidian
chmod 755 ~/.local/bin/obsidian
```
