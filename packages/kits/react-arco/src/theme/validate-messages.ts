/**
 * 表单校验的默认提示（content.md「报错」）。
 *
 * Arco 自带的中文提示偏技术（「不是合法的数字类型」「不符合模式」、带反引号），这里统一替换。
 * 每条是函数：(data, { label }) => 文案。label 是表单项的标签文字；标签不是纯文字时退回字段名。
 * 正则校验（string.match）没法自动说明要求，规定业务必须在 rule.message 里自己写。
 */
type Data = { field?: string; value?: unknown; [k: string]: unknown };
type Info = { label?: unknown };
type Msg = (data: Data, info?: Info) => string;

const name = (d: Data, i?: Info) => (typeof i?.label === 'string' && i.label ? i.label : d.field ?? '');
const m = (fn: (n: string, d: Data) => string): Msg => (d, i) => fn(name(d, i), d);
const format = m((n) => `${n}格式不正确`);

export const validateMessages = {
  // 输入框和选择类都会用到，无法区分时用「请填写」；建议在 rule.message 里写「请输入 / 请选择{字段}」
  required: m((n) => `请填写${n}`),
  type: {
    string: format,
    number: m((n) => `${n}请输入数字`),
    boolean: format,
    array: format,
    object: format,
    url: m((n) => `${n}格式不正确，请输入完整的网址`),
    email: m((n) => `${n}格式不正确，请输入正确的邮箱`),
    ip: m((n) => `${n}格式不正确，请输入正确的 IP 地址`),
  },
  number: {
    min: m((n, d) => `${n}不能小于 ${d.min}`),
    max: m((n, d) => `${n}不能大于 ${d.max}`),
    equal: m((n, d) => `${n}需等于 ${d.equal}`),
    range: m((n, d) => `${n}需在 ${d.min}～${d.max} 之间`),
    positive: m((n) => `${n}需大于 0`),
    negative: m((n) => `${n}需小于 0`),
  },
  array: {
    length: m((n, d) => `${n}需选择 ${d.length} 项`),
    minLength: m((n, d) => `${n}至少选择 ${d.minLength} 项`),
    maxLength: m((n, d) => `${n}最多选择 ${d.maxLength} 项`),
    includes: format,
    deepEqual: format,
    empty: format,
  },
  string: {
    minLength: m((_, d) => `至少 ${d.minLength} 个字`),
    maxLength: m((_, d) => `最多 ${d.maxLength} 个字`),
    length: m((_, d) => `需为 ${d.length} 个字`),
    match: format,
    uppercase: m((n) => `${n}需全部大写`),
    lowercase: m((n) => `${n}需全部小写`),
  },
  object: { deepEqual: format, hasKeys: format, empty: format },
  boolean: { true: format, false: format },
};
