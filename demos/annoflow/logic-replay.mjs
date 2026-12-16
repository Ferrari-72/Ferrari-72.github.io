// Three-valued rules. Validate the entire expression, trace only visited nodes.
const record = x => x !== null && typeof x === "object" && !Array.isArray(x)
const inverse = {"0":"1","1":"0","?":"?"}

function check(node, values, depth = 0) {
  if (depth > 128) throw new Error("规则嵌套过深")
  if (typeof node === "string") {
    if (!node || !Object.hasOwn(values,node)) throw new Error("未知事实字段 " + node)
    return
  }
  if (!record(node) || Object.keys(node).length !== 1) throw new Error("每个节点只允许一个运算符")
  const [op] = Object.keys(node)
  if (op === "not") return check(node[op],values,depth+1)
  if (!["and","or"].includes(op) || !Array.isArray(node[op]) || !node[op].length)
    throw new Error("and 和 or 需要非空条件列表")
  for (const child of node[op]) check(child,values,depth+1)
}

function walk(node,values,path) {
  if (typeof node === "string") {
    const value = values[node]
    path.push({predicate:node,value})
    return value
  }
  const [operator] = Object.keys(node)
  let value
  if (operator === "not") {
    value = inverse[walk(node.not,values,path)]
  } else {
    const stop = operator === "and" ? "0" : "1"
    value = inverse[stop]
    for (const child of node[operator]) {
      const current = walk(child,values,path)
      if (current === stop) {
        value = stop
        break
      }
      if (current === "?") value = "?"
    }
  }
  path.push({operator,value})
  return value
}

export function evaluate(program, values, outputs, fallback) {
  if (![program,values,outputs].every(record) || !Number.isFinite(fallback))
    throw new Error("需要规则、事实、输出映射和数值回退标签")
  if (!Object.values(values).every(v => ["0","1","?"].includes(v)))
    throw new Error("事实只允许 0、1 或 ? 字符串")
  const keys = Object.keys(program)
  if (!keys.length || keys.length !== Object.keys(outputs).length ||
      keys.some(k => !k || !Object.hasOwn(outputs,k) || !Number.isFinite(outputs[k])))
    throw new Error("规则与输出标签不匹配")
  const trace = Object.fromEntries(keys.map(k => [k,[]]))
  const decisions = Object.fromEntries(keys.map(k => {
    check(program[k],values)
    return [k, walk(program[k],values,trace[k])]
  }))
  const hits = keys.filter(k => decisions[k] === "1")
  if (hits.length > 1) throw new Error("多条规则同时命中，请检查事实与规则")
  return {value:hits.length ? outputs[hits[0]] : fallback,decisions,trace}
}
