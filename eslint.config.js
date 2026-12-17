export default [
{ignores:['node_modules/**','dist/**','.build/**','artifacts/**']},
{files:['**/*.js','**/*.mjs'],languageOptions:{ecmaVersion:'latest',sourceType:'module',globals:Object.fromEntries(['process','console','Buffer','fetch','URL','setTimeout','clearTimeout','document','window','getComputedStyle'].map(n=>[n,'readonly']))},rules:{'no-undef':'error','no-unused-vars':['error',{argsIgnorePattern:'^_'}],'no-unreachable':'error','no-constant-binary-expression':'error'}},
{files:['src/**/*.jsx'],languageOptions:{ecmaVersion:'latest',sourceType:'module',parserOptions:{ecmaFeatures:{jsx:true}}},rules:{'no-undef':'error','no-unreachable':'error','no-constant-binary-expression':'error'}}
];
