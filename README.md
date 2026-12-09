# 🧩 Symcon Module Helper

[![Publisher](https://img.shields.io/badge/Publisher-Wilkware-orange?style=flat-square)](https://marketplace.visualstudio.com/publishers/wilkware-vscode)
[![Version](https://img.shields.io/badge/Version-3.3.3-yellow.svg?style=flat-square)](https://github.com/Wilkware/vscode-forminator)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/wilkware-vscode.forminator?color=green&label=Installs&style=flat-square)](https://marketplace.visualstudio.com/items?itemName=wilkware-vscode.forminator)
[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-green.svg?style=flat-square)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![Deutsch](https://img.shields.io/badge/Deutsch-DE-blueviolet.svg?style=flat-square)](README.de.md)

The **Symcon Module Helper** is a comprehensive Visual Studio Code extension for convenient **development of Symcon modules** and libraries.  
It speeds up the **creation, testing and maintenance** of *form.json* configurations and combines a code generator, form editor, project wizard and live preview in a single interface. With just a few clicks, you can generate complete **Symcon libraries** or **modules**, maintain existing projects and automatically add GUIDs, build information and documentation.

## ✨ Main features

### Wizards & generators
- **Library Generator Wizard** → Creates new Symcon library projects  
- **Module Generator Wizard** → Adds new modules to existing libraries
- **Custom templates**: configurable template folder; the repository name (folder name) is available as `{{workspaceName}}`, the bundle name (prefix from the settings + folder name in lower case) as `{{bundleName}}`; files ending in `.hbs` in additional resources are rendered as well
- **Readme patching** → Extends documentation lists when adding new modules
- Intelligent field mapping, module validation, and automatic GUID assignment  
- **Tile visualization** → subsequently extended with functions for tile visualization (module.html template)

### Form and editor functions
- Quick insertion of **Symcon form elements** with a single click  
- Automatically generated, **correctly formatted JSON snippets**  
- **Sidebar editor** for displaying and editing all properties  
- Support for all **standard element types** of the Symcon PHP SDK  

### Live preview
- Real-time preview (HTML, JSON, theme, size) in embedded web view  
- **Persistent settings** (theme, width, height) per workspace  
- Save, load and send preview JSON directly to the iFrame  

### Help and analysis functions
- **Build Info Command** → Updates *library.json* (build number + date)  
- **Splitter GUID Command** → Assigns valid GUIDs in *module.json*  
- **Translate** from *form.json* → *locale.json*  
- **Extraction and registration** of property variables in *Create()*  

## 📋 Requirements

- Visual Studio Code 1.103 or later
- Symcon 6.4 or later (the live preview requires a reachable Symcon server with tile visualization)
- Git (optional) – for code style and Symcon stubs as submodules the project folder must be a Git repository

## 🧰 Installation

- Available in the Visual Studio Marketplace  
    1. Open **Visual Studio Code**
    2. Go to **Extensions (CTRL + SHIFT + X)**
    3. Search for **‘Symcon Module Helper’**
    4. Click **Install**
- Alternatively: Manually install the `.vsix` file via `Extensions: Install from VSIX...`  

## 💡 Usage

1. [Wizards](#user-content-1-wizards)
2. [Forms](#user-content-2-forms)
3. [Live Preview](#user-content-3-live-preview)
4. [Functions](#user-content-4-functions)
5. [Settings](#user-content-5-settings)

### 1. Wizards

#### 1.1. New Project

* Via the command palette (Ctrl + Shift + P) ...  
* Select `Create new project for a module library (via wizard)`  
* The **Project Wizard** opens ...  

   ![Project Wizard](./media/new-project-page.png)  
   <!-- Screenshot: New Project Wizard -->

* Make the appropriate settings and press `Next`  
* The **Library page** opens ...  

   ![New library](./media/new-library-page.png)  
   <!-- Screenshot: New library page -->

* Make the appropriate settings and press `Create and open`  
* Done — VSCode automatically opens the new project!  

#### 1.2. New Module

* Via the command palette (Ctrl + Shift + P) ...  
* Select `Add New Module (via Wizard)`  
* The **Module Wizard** will open ...  

   ![Module Wizard](./media/new-module-page.png)  
   <!-- Screenshot: New Module Wizard -->

* Make the appropriate settings and click `Next`  
* The `Code` page opens ...  

   ![Code](./media/new-code-page.png)  
   <!-- Screenshot: Code page -->

* Make the appropriate settings and click on ‘Add’.  
* Done – the new module is added to the current project (library)!  

### 2. Forms

* Open a `forms.json` file in your project  
* The Symcon form sidebar appears automatically  

   ![Sidebar Overview](./media/sidebar-overview.png)  
   <!-- Screenshot: Sidebar with list of form elements -->

* Place the cursor where you want to insert a new element (e.g., after a closing brace of the previous element)  

* Select a form element in the sidebar  

   ![Form Properties](./media/form-properties.png)  
   <!-- Screenshot: Form for entering element properties -->

* Fill out the properties in the form  

* Click the "Insert Element" button  

* Done — the element is inserted correctly formatted in the JSON  

   ![Inserted Element](./media/inserted-element.png)  
   <!-- Screenshot: Example JSON after insertion -->

### 3. Live Preview

* Open the extension settings and configure the appropriate settings.

   ![Settings Preview](./media/settings-preview.png)  
   <!-- Screenshot: Settings for live preview -->

* Switch to the file ‘module.html’ and press (Ctrl + Shift + P).

   ![Command Preview](./media/command-preview.png)  
   <!-- Screenshot: Call up the command palette -->

* Or open the context menu (right-click)  

   ![Context Preview](./media/context-preview.png)  
   <!-- Screenshot: Context menu -->

* Done – the Symcon live preview is displayed.  

   ![Live Preview](./media/vscode-preview.png)  
   <!-- Screenshot: Live preview -->

### 4. Functions

#### 4.1. Translation

* Select the text you want to translate in the form.json file and open the context menu (right-click)  

   ![Context Menu](./media/context-menu.png)  
   <!-- Screenshot: Context menu -->

* Click on "Add translation to locale.json"  

* Enter your translation in the input dialog ...

   ![Input Box](./media/input-box.png)  
   <!-- Screenshot: Enter translation text -->

* Done — a new line has been added to locale.json!  

#### 4.2. Registration

* Switch to the module.php file and press (Ctrl + Shift + P).

   ![Command Register](./media/command-register.png)  
   <!-- Screenshot: Call up the command palette -->

* Select "Insert RegisterProperty calls into Create()." ...

* Done – for all properties defined in `form.json`, a RegisterProperty call is inserted into the create method of `module.php`!

#### 4.3. Build Information

* Switch to the `libaray.json` file and press (Ctrl + Shift + P) or right-click ...

   ![Command BuildInfo](./media/command-build-info.png)  
   <!-- Screenshot: Call up the command palette -->

* Select ‘Update build information’!  

* Enter a possible offset in days (if the current day is not to be used) ...

   ![Input Offset](./media/input-days.png)  
   <!-- Screenshot: Input offset in days -->

* Done – the attributes `build` and `date` have an updated value!

#### 4.4. Assign splitter

* Switch to the `module.json` file and press (Ctrl + Shift + P) or right-click ...

   ![Command Splitter](./media/command-splitter.png)  
   <!-- Screenshot: Call up the command palette -->

* Select `Assign splitter to module`!  

* Select one of the listed splitters from the list...

   ![Select Splitter](./media/input-splitter.png)  
   <!-- Screenshot: List of available splitters -->

* Done – the corresponding GUIDs are added to `module.json`!

#### 4.5. Creating a Tile Visualization

* Select the module folder containing the `module.php` file (but not yet a `module.html` file) and press (Ctrl + Shift + P) or right-click...

    ![TileVisu command](./media/command-tilevisu.png)
    <!-- Screenshot: Invoking the command palette -->

    ![TileVisu selection](./media/context-tilevisu.png)
    <!-- Screenshot: Context menu -->

* Select "Create Tile Visualization"!

* Done – the relevant functions are added to `module.php` and a new `module.html` file is created.

### 5. Settings

All settings can be found under *File → Preferences → Settings → Extensions → Symcon Module Helper* (or in `settings.json` with the prefix `symcon.`).

#### 5.1. General

| Setting | Default | Description |
| ------- | ------- | ----------- |
| `symcon.general.author` | *(empty)* | Name of the author or developer (pre-filled in the project wizard) |
| `symcon.general.homepage` | `https://symcon.de` | Homepage URL (pre-filled in the project wizard) |
| `symcon.general.version` | `1.0` | Initial version of a library |
| `symcon.general.build` | `%Y%m%d%H%M` | Pattern for the build number. Placeholders: `%Y` year, `%m` month, `%d` day, `%H` hour, `%M` minute, `%S` second, `%t` Unix timestamp, `%V` major version, `%v` minor version |
| `symcon.general.bundlePrefix` | *(empty)* | Prefix for the bundle name, e.g. `de.wilkware.ips.modul`. The project folder name in lower case is appended → `de.wilkware.ips.modul.visutoolkit`. Available in templates as `{{bundleName}}` |

#### 5.2. Project

| Setting | Default | Description |
| ------- | ------- | ----------- |
| `symcon.project.workspace` | *(empty)* | Root directory for development (pre-filled in the project wizard) |
| `symcon.project.templates` | *(empty)* | Custom template folder. If empty or missing, the bundled templates are used |
| `symcon.project.additionalResources` | *(empty)* | Additional files/folders from the custom template folder that are copied into the new project (comma-separated). Missing entries are skipped with a warning |
| `symcon.project.codeStyle` | `https://github.com/symcon/StylePHP.git` | Repository of the PHP code style (added as Git submodule `.style`) |
| `symcon.project.symconStubs` | `https://github.com/symcon/SymconStubs.git` | Repository of the Symcon stubs (Git submodule `tests/stubs`). If empty, the environment variable `IPS_STUBS_PATH` is used |

Git submodules are only added if the project folder is already a Git repository.

#### 5.3. Form

| Setting | Default | Description |
| ------- | ------- | ----------- |
| `symcon.form.alwaysIncludes` | `name,caption` | Parameters that are always written, even if empty or default (comma-separated) |
| `symcon.form.emptyValues` | `true` | Fields with an empty value are written to the form |
| `symcon.form.deleteDefaults` | `false` | Fields with default values are not written to the form |
| `symcon.form.defaultWidth` | *(empty)* | Overrides the default width (in `px` or `%`) |

#### 5.4. Preview

| Setting | Default | Description |
| ------- | ------- | ----------- |
| `symcon.preview.serverIP` | `127.0.0.1` | IP address of the Symcon server delivering the tile visualization |
| `symcon.preview.serverPort` | `3777` | Port of the Symcon server |
| `symcon.preview.themes` | `light: …`<br>`dark: …` | Themes, one line per theme: `name: background, accent, card, content` |

#### 5.5. Custom templates

If a custom template folder is set, it replaces the bundled templates completely – so it must contain all required templates (exception: if `vsc.code-workspace.hbs` is missing, the bundled one is used). The easiest way is to copy the content of the extension's `resources/templates` as a starting point. All files ending in `.hbs` are rendered with [Handlebars](https://handlebarsjs.com/) and stored without `.hbs` – this also applies to files in the additional resources.

Example with `.vscode/sftp.json.hbs` in the template folder:

```json
{
    "name": "{{workspaceName}}",
    "remotePath": "/var/lib/symcon/modules/{{bundleName}}"
}
```

```text
symcon.project.templates:           C:\Develop\symcon\_ips-templates
symcon.project.additionalResources: .github, .vscode, composer.json, LICENSE
symcon.general.bundlePrefix:        de.wilkware.ips.modul
```

Important placeholders:

| Placeholder | Content |
| ----------- | ------- |
| `{{workspaceName}}` | Name of the project folder, e.g. `VisuToolkit` |
| `{{bundleName}}` | Bundle name, e.g. `de.wilkware.ips.modul.visutoolkit` |
| `{{libraryName}}`, `{{libraryAuthor}}`, `{{libraryVersion}}`, `{{libraryCompatibility}}`, … | Values from the project wizard |
| `{{moduleName}}`, `{{moduleClass}}`, `{{modulePrefix}}`, `{{moduleId}}`, … | Values from the module wizard (`moduleClass` = name without spaces) |
| `{{codingClass}}`, `{{moduleIsStrict}}` | Base class (`IPSModule`/`IPSModuleStrict`) |
| `{{projectPHPVersion}}` | PHP version matching the Symcon version, e.g. `80500` |

## 📝 Release Notes

All changes per version are listed in the [CHANGELOG](CHANGELOG.md).

## 🧑‍💻 Target Audience

This extension is targeted at developers of Symcon modules using the PHP SDK.

---

## 📌 Feedback & Contributions

Contributions and feedback are very welcome! Feel free to open issues or pull requests on the [GitHub repository](https://github.com/Wilkware/vscode-forminator).

---

## 👨‍💻 About me

I’ve been passionate about home automation for over 10 years.
Lately, I’ve been actively contributing to the Symcon community with various scripts and modules.
You can find me there under @pitti ;-)

This extension is a small way for me to share some of that experience with the community.

[![GitHub](https://img.shields.io/badge/GitHub-@wilkware-181717.svg?style=for-the-badge&logo=github)](https://wilkware.github.io/)

## 💰 Donate

This software is free to use for non-commercial purposes.
If you enjoy using it and would like to support ongoing development, a small donation would be sincerely appreciated.

[![PayPal](https://img.shields.io/badge/PayPal-spenden-00457C.svg?style=for-the-badge&logo=paypal)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=8816166)

## ©️ License

© Wilkware, 2026. Licensed under CC BY-NC-SA 4.0.  
You may share and adapt this work non-commercially with attribution and under the same license. 

[![Licence](https://img.shields.io/badge/License-CC_BY--NC--SA_4.0-EF9421.svg?style=for-the-badge&logo=creativecommons)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
