import { EXTENSION } from '@consts/extension-const';
import { aiService } from '@services/aiService';
import { commands, ExtensionContext } from 'vscode';

export function activate(context: ExtensionContext) {
	const connectCmd = commands.registerCommand(EXTENSION.commands.connect, async () => {
		await aiService.connect(context);
	});

	const disconnectCmd = commands.registerCommand(EXTENSION.commands.disconnect, async () => {
		await aiService.disconnect(context);
	});

	const mainCmd = commands.registerCommand(EXTENSION.commands.main, async () => {
		await aiService.main(context);
	});

	context.subscriptions.push(connectCmd, disconnectCmd, mainCmd);
}

export function deactivate() { }
