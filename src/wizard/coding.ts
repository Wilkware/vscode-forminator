import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { SEVERITY, ValidatorResponseItem, WizardPageDefinition } from '@redhat-developer/vscode-wizard';

// Ab dieser Symcon-Version wird nur noch IPSModuleStrict angeboten
const STRICT_ONLY_VERSION = 9.0;

// Page definitions
export const CodingPage: WizardPageDefinition = {
    id: 'coding',
    title: "Programmierung",
    description: "Stellt Einstellungen für Aufbau, Verhalten und Integration des Moduls bereit.",
    fields: [
        {
            id: "codingClass",
            label: "Basisklasse:",
            type: "select",
            properties: { options: ["IPSModule", "IPSModuleStrict"] },
            initialValue: "IPSModule"
        },
        {
            id: "codingMethods",
            label: "Methoden",
            description: "Auswahl an zusätzlichen vodefinierten Methoden.",
            childFields: [
                {
                    id: "codingConfigForm",
                    label: "<i>GetConfigurationForm</i> hinzufügen",
                    type: "checkbox",
                    description: "Hilfreich wenn man die Elemente der Modulkonfiguration manipulieren möchte"
                },
                {
                    id: "codingMessageSink",
                    label: "<i>MessageSink</i> hinzufügen",
                    type: "checkbox",
                    description: "Hilfreich wenn man auf Wert-Änderungen von ausgewählten Variablen reagieren möchte",
                },
                {
                    id: "codingRequestAction",
                    label: "<i>RequestAction</i> hinzufügen",
                    type: "checkbox",
                    description: "Hilfreich wenn man auf ausgewählte Aktionen reagieren möchte",
                },
                {
                    id: "codingGetCompatibleParents",
                    label: "<i>GetCompatibleParents</i> hinzufügen",
                    type: "checkbox",
                    description: "Hilfreich für das Verbinden mit kompatiblen Elterninstanzen.",
                },
                {
                    id: "codingEchoMessage",
                    label: "<i>EchoMessage</i> hinzufügen",
                    type: "checkbox",
                    description: "Hilfreich um Nachrichten während der Konfiguration im Modul zu zeigen. Setzt entsprechendes Popup-Element in der form.json vorraus.",
                }
            ]
        },
        {
            id: "codingVisu",
            label: "Visualisierung",
            description: "Aktiviert die Integration der neuen Kachel-Visualisierung.",
            childFields: [
                {
                    id: "codingVisuSupport",
                    label: "Generelle Unterstützung für die neue Kachel-Visualisierung?",
                    type: "checkbox",
                    description: "Setzt entsprechende Version von Symcon ab 7.0, besser 8.1 vorraus!"
                },
                {
                    id: "codingVisuColor",
                    label: "Unterstützung für Behandlung von Farbwerten hinzuzufügen?",
                    type: "checkbox",
                    description: "Fügt entsprechende Funktionen für Austausch von HTML-Farbwerten hinzu.",
                },
                {
                    id: "codingVisuMedia",
                    label: "Unterstützung für Medien (Bilder) hinzuzufügen?",
                    type: "checkbox",
                    description: "Fügt entsprechende Funktionen zum Kodieren von Medieninhalten hinzu.",
                }
            ]
        },
        {
            id: "codingDocumentation",
            label: "Dokumentation",
            description: "Soll die Modulbeschreibung als Hauptdokumentation oder als Teil der gesamten Dokumentation dienen.",
            childFields: [
                {
                    id: "codingReadme",
                    label: "README-Datei",
                    type: "radio",
                    initialValue: "Modul",
                    description: "Wähle <b>Modul</b>, wenn die Moduledokumentation in die Haupt-README integriert werden soll (verlinkt).<br />Wähle <b>Bibliothek</b>, wenn es nur dieses Modul im Projekt geben wird und dessen README als Hauptdokumentation dienen soll.",
                    properties: {
                        options: [
                            "Modul", "Bibliothek"
                        ]
                    }
                }
            ]
        }
    ],
    validator: (parameters: any) => {
        const items: ValidatorResponseItem[] = [];

        // === Basisklasse ===
        if (parameters.codingClass === 'IPSModule' && isStrictOnly(getLibraryCompatibility())) {
            items.push({
                severity: SEVERITY.ERROR,
                template: {
                    id: "codingClass",
                    content: `Ab Symcon ${STRICT_ONLY_VERSION.toFixed(1)} ist nur noch <i>IPSModuleStrict</i> erlaubt`
                }
            });
        }

        return { items };
    }
};

/**
 * Liest die Kompatibilitätsversion aus der library.json des Workspaces
 *
 * @return string|undefined Version (z.B. "9.0") oder undefined
 */
export function getLibraryCompatibility(): string | undefined {
    const folders = vscode.workspace.workspaceFolders;
    if (!folders) {
        return undefined;
    }
    for (const folder of folders) {
        const candidate = path.join(folder.uri.fsPath, 'library.json');
        if (!fs.existsSync(candidate)) {
            continue;
        }
        try {
            const json = JSON.parse(fs.readFileSync(candidate, 'utf8'));
            return json?.compatibility?.version;
        } catch {
            return undefined;
        }
    }
    return undefined;
}

/**
 * Prüft, ob für die Symcon-Version nur noch IPSModuleStrict erlaubt ist
 *
 * @param version: string|undefined Symcon-Version
 *
 * @return boolean TRUE ab Version 9.0
 */
export function isStrictOnly(version: string | undefined): boolean {
    const num = parseFloat(version ?? '');
    return !isNaN(num) && num >= STRICT_ONLY_VERSION;
}

/**
 * Passt die Auswahl der Basisklasse an die Kompatibilität der Bibliothek an
 * (ab Symcon 9.0 nur noch IPSModuleStrict)
 *
 * @return void
 */
export function updateCodingClassOptions(): void {
    const field: any = CodingPage.fields.find((f: any) => f.id === 'codingClass');
    if (!field) {
        return;
    }
    if (isStrictOnly(getLibraryCompatibility())) {
        field.properties = { options: ['IPSModuleStrict'] };
        field.initialValue = 'IPSModuleStrict';
    } else {
        field.properties = { options: ['IPSModule', 'IPSModuleStrict'] };
        field.initialValue = 'IPSModule';
    }
}
