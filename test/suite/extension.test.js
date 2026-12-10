const assert = require('assert');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
// const myExtension = require('../extension');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('RegExr command is registered when the extension activates', async () => {
        const extension = vscode.extensions.getExtension('OrangeX4.regexr-vscode');
        assert.ok(extension, 'RegExr extension must be discoverable');
        await extension.activate();
        assert.ok((await vscode.commands.getCommands(true)).includes('regexr-vscode.regexr'));
    });

    test('Sample test', () => {
		assert.equal(-1, [1, 2, 3].indexOf(5));
		assert.equal(-1, [1, 2, 3].indexOf(0));
	});
});
