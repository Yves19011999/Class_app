import { readFile, writeFile } from 'node:fs/promises';

const path = 'android/app/build.gradle';
let gradle = await readFile(path, 'utf8');
const marker = '// CLASSE_STABLE_SIGNING';
if (!gradle.includes(marker)) {
  gradle += `
${marker}
def classeKeystore = System.getenv('ANDROID_KEYSTORE_FILE')
def classeStorePassword = System.getenv('ANDROID_KEYSTORE_PASSWORD')
def classeAlias = System.getenv('ANDROID_KEY_ALIAS')
def classeKeyPassword = System.getenv('ANDROID_KEY_PASSWORD')
if (classeKeystore && classeStorePassword && classeAlias && classeKeyPassword) {
    android.signingConfigs.create('classeStable') {
        storeFile file(classeKeystore)
        storePassword classeStorePassword
        keyAlias classeAlias
        keyPassword classeKeyPassword
    }
    android.buildTypes.getByName('debug').signingConfig = android.signingConfigs.getByName('classeStable')
    android.buildTypes.getByName('release').signingConfig = android.signingConfigs.getByName('classeStable')
}
`;
  await writeFile(path, gradle);
}
console.log('Signature Android stable configurée pour les builds fournis avec une clé CI.');
