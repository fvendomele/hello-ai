import { VSCODE_CMDS } from '@consts/vscodeCmd-const';
import * as vscode from 'vscode';

export class CodeDefinitionHelper {
    static getElementsToPrompt = async (): Promise<{ research: string, definitions: Set<string>; } | undefined> => {
        const editor = vscode.window.activeTextEditor;

        if (!editor || editor.selection.isEmpty) return undefined;

        const research = CodeDefinitionHelper.getResearch(editor);
        const definitions = await CodeDefinitionHelper.getDefinitions(editor);

        return definitions ? { research, definitions } : undefined;
    };

    private static getResearch = (editor: vscode.TextEditor): string => {
        const doc = editor.document;
        const startPosition = new vscode.Position(editor.selection.start.line, 0);
        const endPosition = doc.positionAt(doc.getText().length);
        const text = doc.getText(new vscode.Range(startPosition, endPosition));
        const match = text.match(/([^;]*)[;\n]/);

        return match ? match[1].trim() : text.trim();
    };

    private static getDefinitions = async (editor: vscode.TextEditor): Promise<Set<string> | undefined> => {
        const currentUri = editor.document.uri;
        const currentPosition = editor.selection.start;
        const locations = await vscode.commands.executeCommand<vscode.Location[]>(
            VSCODE_CMDS.typeDefinitionProvider,
            currentUri,
            currentPosition
        );

        if (!locations || locations.length == 0) return undefined;

        const result = new Set<string>();

        for (const target of locations) {
            const doc = await vscode.workspace.openTextDocument(target.uri);
            const startPosition = new vscode.Position(target.range.start.line, 0);
            const endPosition = doc.positionAt(doc.getText().length);
            const textFromStart = doc.getText(new vscode.Range(startPosition, endPosition));
            const codeBlock = CodeDefinitionHelper.extractBlock(textFromStart);

            result.add(codeBlock);
        }

        return result;
    };

    private static extractBlock = (code: string): string => {
        let openBrackets = 0;
        let endIndex = 0;
        let foundFirstBracket = false;

        for (let i = 0; i < code.length; i++) {
            if (code[i] == '{') {
                openBrackets++;
                foundFirstBracket = true;
            } else if (code[i] == '}') {
                openBrackets--;
            }

            if (foundFirstBracket && openBrackets == 0) {
                endIndex = i + 1;
                break;
            }
        }

        // Si pas d'accolade ou structure étrange, on renvoie par défaut les 5 premières lignes
        if (endIndex == 0)
            return code.split('\n').slice(0, 5).join('\n');

        return code.substring(0, endIndex);
    };
}