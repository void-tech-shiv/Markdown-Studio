export function wrapSelection(text,start,end,before,after=before,placeholder="text"){const selection=text.slice(start,end)||placeholder;return {text:text.slice(0,start)+before+selection+after+text.slice(end),start:start+before.length,end:start+before.length+selection.length};}

export function stats(text){return {words:text.trim()?text.trim().split(/\s+/u).length:0,characters:text.length,lines:text.split("\n").length};}

export function safeDraft(value,fallback){return typeof value==="string"&&value.length<=100000?value:fallback;}