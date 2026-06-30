import { QuickPickItem } from 'vscode';

export type ProviderQuickPickItem = QuickPickItem & {
    value: string;
};