Prism.languages.bash = {
  'shebang': { pattern: /^#!\s*\/.*/, alias: 'important' },
  'comment': { pattern: /(^|[^"{\\$])#.*/, lookbehind: true },
  'string': [
    { pattern: /((?:^|[^\\])(?:\\{2})*)"(?:\\[\s\S]|\$\([^)]+\)|`[^`]+`|[^"\\])*"/, lookbehind: true, greedy: true },
    { pattern: /((?:^|[^$\\])(?:\\{2})*)'(?:\\[\s\S]|[^'\\])*'/, lookbehind: true, greedy: true }
  ],
  'variable': /\$(?:\w+|[*@#?$!0-9-])|\$\{[^}]+\}/,
  'function': {
    pattern: /(^|[\s;|&])(?:ls|cd|pwd|mkdir|rm|cp|mv|cat|grep|sed|awk|find|sort|head|tail|curl|wget|git|mongo|mongosh|mongostat|mongotop|mongodump|mongorestore|python3?|node|npm|npx|sudo|export|echo|less|tail|tee|chmod|chown|ps|kill|brew|apt|yum|systemctl|service|ssh|scp|rsync|tar|gzip|gunzip|zip|unzip|diff|patch|make|cmake|gcc|clang)(?=[\s;|&]|$)/,
    lookbehind: true
  },
  'keyword': {
    pattern: /(^|[\s;|&])(?:if|then|else|elif|fi|for|while|in|do|done|case|esac|function|return|break|continue|exit)(?=[\s;|&]|$)/,
    lookbehind: true
  },
  'boolean': { pattern: /(^|[\s;|&])(?:true|false)(?=[\s;|&]|$)/, lookbehind: true },
  'operator': /&&?|\|\|?|;|=|<<?|>>?|!/,
  'number': /\b\d+\b/,
  'punctuation': /[{}[\]()]/
};
Prism.languages.shell = Prism.languages.bash;
Prism.languages.sh = Prism.languages.bash;
