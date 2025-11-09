// className('foo', true && 'bar', 'baz', { bax:false });
// => 'foo bar baz'
export function classNames(...arg: any[]) {
  let result = '';
  for (let i in arg) {
    let value = arg[i];
    if (value) {
      let valueCombined = toValueName(value);
      if (valueCombined) {
        result && (result += ' ');
        result += valueCombined;
      }
    }
  }
  return result;
}

function toValueName(value: any) {
  let result = '';
  if (typeof value === 'string' || typeof value === 'number') {
    result += value;
  } else if (typeof value === 'object') {
    if (Array.isArray(value)) {
      for (let i in value) {
        if (value[i]) {
          let str = toValueName(value[i]);
          if (str) {
            result && (result += ' ');
            result += str;
          }
        }
      }
    } else {
      for (let v in value) {
        if (value[v]) {
          result && (result += ' ');
          result += v;
        }
      }
    }
  }

  return result;
}
