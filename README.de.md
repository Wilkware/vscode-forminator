# 🧩 Symcon Modul Helfer

[![Publisher](https://img.shields.io/badge/Publisher-Wilkware-orange?style=flat-square)](https://marketplace.visualstudio.com/publishers/wilkware-vscode)
[![Version](https://img.shields.io/badge/Version-3.3.3-yellow.svg?style=flat-square)](https://github.com/Wilkware/vscode-forminator)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/wilkware-vscode.forminator?color=green&label=Installs&style=flat-square)](https://marketplace.visualstudio.com/items?itemName=wilkware-vscode.forminator)
[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-green.svg?style=flat-square)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![English](https://img.shields.io/badge/English-EN-blueviolet.svg?style=flat-square)](README.md)

Der **Symcon Modul Helfer** ist eine umfassende Visual Studio Code Extension zur komfortablen **Entwicklung von Symcon-Modulen** und Bibliotheken.  
Er beschleunigt das **Erstellen, Testen und Pflegen** von *form.json*-Konfigurationen und vereint Code-Generator, Formular-Editor, Projekt-Wizard und Live-Preview in einer einzigen Oberfläche. Mit nur wenigen Klicks können komplette **Symcon-Bibliotheken** oder **Module** generiert, bestehende Projekte gepflegt und automatisch mit GUIDs, Build-Informationen und Dokumentation versehen werden.

## ✨ Hauptfunktionen

### Wizards & Generatoren
- **Library Generator Wizard** → Erstellt neue Symcon-Bibliotheksprojekte  
- **Module Generator Wizard** → Fügt neue Module zu bestehenden Bibliotheken hinzu  
- **Benutzerdefinierte Templates**: eigener Vorlagen-Ordner konfigurierbar; der Repo-Name (Ordnername) steht als `{{workspaceName}}` zur Verfügung, der Bundle-Name (Präfix aus den Einstellungen + Ordnername in Kleinbuchstaben) als `{{bundleName}}`; Dateien mit Endung `.hbs` in zusätzlichen Ressourcen werden ebenfalls befüllt  
- **Readme-Patching** → erweitert Dokumentationslisten beim Hinzufügen neuer Module  
- Intelligentes Feld-Mapping, Modul-Validierung und automatische GUID-Vergabe
- **Kachelvisualisierung** → erweitert Nachträglich um Funktionen für Tile Visu (module.html Template)

### Formular- und Editor-Funktionen
- Schnelles Einfügen von **Symcon Formular-Elementen** per Klick  
- Automatisch erzeugte, **korrekt formatierte JSON-Snippets**  
- **Sidebar-Editor** zur Anzeige und Bearbeitung aller Eigenschaften  
- Unterstützung aller **Standard-Elementtypen** des Symcon PHP-SDK  

### Live Preview
- Echtzeit-Vorschau (HTML, JSON, Theme, Größe) im eingebetteten Webview  
- **Persistente Einstellungen** (Theme, Breite, Höhe) pro Workspace  
- Preview-JSON speichern, laden und direkt an das iFrame senden  

### Hilfs- und Analysefunktionen
- **Build Info Command** → Aktualisiert *library.json* (Buildnummer + Datum)  
- **Splitter GUID Command** → Weist gültige GUIDs in *module.json* zu  
- **Übersetzen** von *form.json* → *locale.json*  
- **Extraktion und Registrierung** von Property-Variablen in *Create()*  

## 📋 Voraussetzungen

- Visual Studio Code ab Version 1.103
- Symcon ab Version 6.4 (für die Live-Vorschau ein erreichbarer Symcon-Server mit Kachel-Visualisierung)
- Git (optional) – für Code-Style und Symcon-Stubs als Submodule muss der Projektordner ein Git-Repository sein

## 🧰 Installation

- Verfügbar im Visual Studio Marketplace  
    1. Öffne **Visual Studio Code**  
    2. Gehe zu **Erweiterungen (CTRL + SHIFT + X)**  
    3. Suche nach **"Symcon Modul Helfer"**  
    4. Klicke auf **Installieren**
- Alternativ: Manuelle Installation der `.vsix` Datei via `Extensions: Install from VSIX...`  

## 💡 Verwendung

1. [Assistenten](#user-content-1-assistenten)
2. [Formulare](#user-content-2-formulare)
3. [Live Vorschau](#user-content-3-live-vorschau)
4. [Funktionen](#user-content-4-funktionen)
5. [Einstellungen](#user-content-5-einstellungen)

### 1. Assistenten

#### 1.1. Neues Projekt

* Über die Befehlspalette ... (Strg + Umschalt + P)  
* `Neues Projekt für eine Modulbibliothek erstellen (über Assistent)` auswählen  
* Der **Projekt Assizent** wird geöffent ...  

   ![Projekt Assitent](./media/new-project-page.png)  
   <!-- Screenshot: Neues Projekt Assistent -->

* Nimm die entsprechenden Einstellungen vor und drücke auf `Weiter`  
* Die **Bibliotheks-Seite** wird geöffnet ...  

   ![Neue Bibliothek](./media/new-library-page.png)  
   <!-- Screenshot: Neue Bibliothek Seite -->

* Nimm die entsprechenden Einstellungen vor und drücke auf `Erstellen und öffnen`  
* Ferig — VSCode öffent automatisch das neu Projekt!  

#### 1.2. Neues Modul

* Über die Befehlspalette ... (Strg + Umschalt + P)  
* `Neues Modul hinzufügen (über Assistent)` auswählen  
* Der **Modul Assizent** wird geöffent ...  

   ![Modul Assitent](./media/new-module-page.png)  
   <!-- Screenshot: Neues Modul Assistent -->

* Nimm die entsprechenden Einstellungen vor und drücke auf `Weiter`  
* Die **Programmierungs-Seite** wird geöffnet ...  

   ![Programmierung](./media/new-code-page.png)  
   <!-- Screenshot: Programmierung Seite -->

* Nimm die entsprechenden Einstellungen vor und drücke auf `Hinzufügen`  
* Ferig — das neue Modul wird dem aktuellen Projekt (Bibliothek) hinzugefügt!  

### 2. Formulare

* Öffne eine `forms.json` Datei im Projekt  
* Die Symcon Form Sidebar wird automatisch angezeigt  

   ![Sidebar Übersicht](./media/sidebar-overview.png)  
   <!-- Screenshot: Sidebar mit Liste der Formular-Elemente -->

* Positioniere den Cursor an die gewünschte Stelle im JSON (z.B. nach einer schließenden Klammer eines Elements)  

* Wähle in der Sidebar ein Formular-Element aus  

   ![Formular-Eigenschaften](./media/form-properties.png)  
   <!-- Screenshot: Formular zur Eingabe der Eigenschaften -->

* Fülle die Eigenschaften im Formular aus  

* Klicke auf „Element einfügen“  

* Fertig — das Element wird korrekt und formatiert im JSON eingefügt!  

   ![Eingefügtes Element](./media/inserted-element.png)  
   <!-- Screenshot: Beispiel JSON nach dem Einfügen -->

### 3. Live Vorschau

* Öffne die Erweiterungseinstellungen nimm die entsprechenden Einstellungen vor  

   ![Settings Preview](./media/settings-preview.png)  
   <!-- Screenshot: Settings for live preview -->

* Wechseln zur Datei „module.html“ und drücken (Strg + Umschalt + P) ...  

   ![Command Preview](./media/command-preview.png)  
   <!-- Screenshot: Call up the command palette -->

* Oder öffnen Sie das Kontextmenü (Rechtsklick)  

   ![Context Preview](./media/context-preview.png)  
   <!-- Screenshot: Context menu -->

* Fertig – die Symcon-Live-Vorschau wird angezeigt!  

   ![Live Preview](./media/vscode-preview.png)  
   <!-- Screenshot: Live preview -->

### 4. Funktionen

#### 4.1. Übersetzungen

* Markiere den zu übersetzenden Text in der form.json Datei und aktiviere das Kontext-Menü (rechte Maustaste)  

   ![Kontext Menu](./media/context-menu.png)  
   <!-- Screenshot: Context Menü für Übersetzung -->

* Klicke auf "Übersetzung zur `locale.json` hinzufügen"  

* Gib deine Übersetzung in den Dialog ein ...  

   ![Eingabe Feld](./media/input-box.png)  
   <!-- Screenshot: Eingabe der Übersewtzung -->

* Fertig — eine neue Zeile wurde zur `locale.json`  hinzugefügt!  

#### 4.2. Registrierungen

* Wechseln in die `module.php` Datei und drücke (Strg + Umschalt + P) ...  

   ![Kommando Register](./media/command-register.png)  
   <!-- Screenshot: Aufruf Befehlspalette -->

* Wähle "Füge RegisterProperty-Aufrufe in Create() ein." aus!  

* Fertig – für alle in form.json definierten Eigenschaften wird ein RegisterProperty-Aufruf in die create-Methode von module.php eingefügt!  

#### 4.3. Build Informationen

* Wechseln in die `libaray.json` Datei und drücke (Strg + Umschalt + P) oder rechte Maustaste ...  

   ![Kommando BuildInfo](./media/command-build-info.png)  
   <!-- Screenshot: Aufruf Befehlspalette -->

* Wähle "Build-Informationen aktualisieren" aus!  

* Gib einen möglichen Versatz an Tagen ein (falls nicht aktueller Tag herangezogen werden soll) ...  

   ![Eingabe Versatz](./media/input-days.png)  
   <!-- Screenshot: Eingabe des Versatzes in Tagen -->

* Fertig – die Attribute `build` und `date` haben einen aktualisierten Wert!  

#### 4.4. Splitter zuweisen

* Wechseln in die `module.json` Datei und drücke (Strg + Umschalt + P) oder rechte Maustaste ...  

   ![Kommando Splitter](./media/command-splitter.png)  
   <!-- Screenshot: Aufruf Befehlspalette -->

* Wähle "Splitter zu Modul zuweisen" aus!  

* Wähle einen der aufgelisteten Splitter aus der Liste aus ...  

   ![Auswahl Splitter](./media/input-splitter.png)  
   <!-- Screenshot: Lister der verfügbaren Splitter -->

* Fertig – die entsprechenden GUIDs werden zur `module.json` hinzugefügt!  

#### 4.5. Kachelvisualisierung anlegen

* Auswahl des Modul-Ordners, welcher die `module.php` Datei enthält und noch keine `module.html` Datei und drücke (Strg + Umschalt + P) oder rechte Maustaste ...  

   ![Kommando TileVisu](./media/command-tilevisu.png)  
   <!-- Screenshot: Aufruf Befehlspalette -->

   ![Auswahl TileVisu](./media/context-tilevisu.png)  
   <!-- Screenshot: Context-Menu -->

* Wähle "Kachelvisualisierung anlegen" aus!  

* Fertig – die entsprechenden Funktionen werden der `module.php`hinzugefügt und ein neue `module.html` wird erzeugt.

### 5. Einstellungen

Alle Einstellungen findest du unter *Datei → Einstellungen → Einstellungen → Erweiterungen → Symcon Modul Helfer* (oder in der `settings.json` unter dem Präfix `symcon.`).

#### 5.1. Allgemein

| Einstellung | Standard | Beschreibung |
| ----------- | -------- | ------------ |
| `symcon.general.author` | *(leer)* | Name des Autors bzw. Entwicklers (Vorbelegung im Projekt-Assistenten) |
| `symcon.general.homepage` | `https://symcon.de` | URL der Homepage (Vorbelegung im Projekt-Assistenten) |
| `symcon.general.version` | `1.0` | Initiale Version einer Bibliothek |
| `symcon.general.build` | `%Y%m%d%H%M` | Muster für die Buildnummer. Platzhalter: `%Y` Jahr, `%m` Monat, `%d` Tag, `%H` Stunde, `%M` Minute, `%S` Sekunde, `%t` Unix-Zeitstempel, `%V` Major-Version, `%v` Minor-Version |
| `symcon.general.bundlePrefix` | *(leer)* | Präfix für den Bundle-Namen, z. B. `de.wilkware.ips.modul`. Angehängt wird der Projektordner in Kleinbuchstaben → `de.wilkware.ips.modul.visutoolkit`. In Vorlagen als `{{bundleName}}` verfügbar |

#### 5.2. Projekt

| Einstellung | Standard | Beschreibung |
| ----------- | -------- | ------------ |
| `symcon.project.workspace` | *(leer)* | Stammverzeichnis für die Entwicklung (Vorbelegung im Projekt-Assistenten) |
| `symcon.project.templates` | *(leer)* | Eigener Vorlagen-Ordner. Ist er leer oder nicht vorhanden, werden die mitgelieferten Vorlagen verwendet |
| `symcon.project.additionalResources` | *(leer)* | Weitere Dateien/Ordner aus dem eigenen Vorlagen-Ordner, die ins neue Projekt kopiert werden (kommagetrennt). Fehlende Einträge werden mit Warnung übersprungen |
| `symcon.project.codeStyle` | `https://github.com/symcon/StylePHP.git` | Repository für den PHP-Code-Style (wird als Git-Submodul `.style` eingebunden) |
| `symcon.project.symconStubs` | `https://github.com/symcon/SymconStubs.git` | Repository der Symcon-Stubs (Git-Submodul `tests/stubs`). Ist es leer, wird die Umgebungsvariable `IPS_STUBS_PATH` verwendet |

Die Git-Submodule werden nur angelegt, wenn der Projektordner bereits ein Git-Repository ist.

#### 5.3. Formular

| Einstellung | Standard | Beschreibung |
| ----------- | -------- | ------------ |
| `symcon.form.alwaysIncludes` | `name,caption` | Parameter, die immer geschrieben werden, auch wenn sie leer oder voreingestellt sind (kommagetrennt) |
| `symcon.form.emptyValues` | `true` | Felder mit leerem Wert werden ins Formular übernommen |
| `symcon.form.deleteDefaults` | `false` | Felder mit Standardwerten werden nicht ins Formular übernommen |
| `symcon.form.defaultWidth` | *(leer)* | Überschreibt die Standardbreite (in `px` oder `%`) |

#### 5.4. Vorschau

| Einstellung | Standard | Beschreibung |
| ----------- | -------- | ------------ |
| `symcon.preview.serverIP` | `127.0.0.1` | IP-Adresse des Symcon-Servers, der die Kachel-Visualisierung ausliefert |
| `symcon.preview.serverPort` | `3777` | Port des Symcon-Servers |
| `symcon.preview.themes` | `light: …`<br>`dark: …` | Themes, eine Zeile je Theme: `Name: Hintergrund, Akzent, Karte, Inhalt` |

#### 5.5. Eigene Vorlagen

Ist ein eigener Vorlagen-Ordner eingestellt, ersetzt er die mitgelieferten Vorlagen vollständig – er muss also alle benötigten Vorlagen enthalten (Ausnahme: fehlt `vsc.code-workspace.hbs`, wird die mitgelieferte verwendet). Am einfachsten kopierst du dazu den Inhalt von `resources/templates` der Erweiterung als Ausgangsbasis. Alle Dateien mit der Endung `.hbs` werden mit [Handlebars](https://handlebarsjs.com/) befüllt und ohne `.hbs` abgelegt – das gilt auch für Dateien in den zusätzlichen Ressourcen.

Beispiel mit `.vscode/sftp.json.hbs` im Vorlagen-Ordner:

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

Wichtige Platzhalter:

| Platzhalter | Inhalt |
| ----------- | ------ |
| `{{workspaceName}}` | Name des Projektordners, z. B. `VisuToolkit` |
| `{{bundleName}}` | Bundle-Name, z. B. `de.wilkware.ips.modul.visutoolkit` |
| `{{libraryName}}`, `{{libraryAuthor}}`, `{{libraryVersion}}`, `{{libraryCompatibility}}`, … | Angaben aus dem Projekt-Assistenten |
| `{{moduleName}}`, `{{moduleClass}}`, `{{modulePrefix}}`, `{{moduleId}}`, … | Angaben aus dem Modul-Assistenten (`moduleClass` = Name ohne Leerzeichen) |
| `{{codingClass}}`, `{{moduleIsStrict}}` | Basisklasse (`IPSModule`/`IPSModuleStrict`) |
| `{{projectPHPVersion}}` | PHP-Version passend zur Symcon-Version, z. B. `80500` |

## 📝 Änderungen

Alle Änderungen je Version stehen im [CHANGELOG](CHANGELOG.md).

## 🧑‍💻 Zielgruppe

Diese Erweiterung richtet sich an Entwickler von Symcon-Modulen mit dem PHP-SDK.

---

## 📌 Feedback & Mitwirkung

Beiträge und Feedback sind sehr willkommen! Issues oder Pull Requests gerne im [GitHub-Repository](https://github.com/Wilkware/vscode-forminator).

---

## 👨‍💻 Über mich

Ich beschäftige mich seit über 10 Jahren leidenschaftlich mit Hausautomation.
In letzter Zeit bringe ich mich aktiv mit verschiedenen Skripten und Modulen in die Symcon-Community ein.
Dort findet man mich unter @pitti ;-)

Mit dieser Erweiterung möchte ich einen Teil dieser Erfahrung mit der Community teilen.

[![GitHub](https://img.shields.io/badge/GitHub-@wilkware-181717.svg?style=for-the-badge&logo=github)](https://wilkware.github.io/)

## 💰 Spenden

Die Software ist für die nicht-kommerzielle Nutzung kostenlos.
Wer die Weiterentwicklung unterstützen möchte, kann gerne eine kleine Spende geben – vielen Dank!

[![PayPal](https://img.shields.io/badge/PayPal-spenden-00457C.svg?style=for-the-badge&logo=paypal)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=8816166)

## ©️ Lizenz

© Wilkware, 2026. Lizenziert unter CC BY-NC-SA 4.0.  
Das Werk darf nicht-kommerziell geteilt und bearbeitet werden – mit Namensnennung und unter gleicher Lizenz.

[![Licence](https://img.shields.io/badge/License-CC_BY--NC--SA_4.0-EF9421.svg?style=for-the-badge&logo=creativecommons)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
