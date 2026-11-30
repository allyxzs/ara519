/** Optional LLM normalization. The model may only choose from canonical phrases;
 * all device actions are still generated and safety-checked by the local parser. */
const canonical = new Set(["modo cinema", "vou dormir", "apague as luzes", "abaixe a temperatura", "tranque a porta", "destranque a porta"]);
export async function interpretAmbiguousCommand(input: string): Promise<string | null> {
  const base=process.env.LLM_BASE_URL, key=process.env.LLM_API_KEY, model=process.env.LLM_MODEL;
  if(!base || !key || !model || !input.trim()) return null;
  const controller=new AbortController(); const timeout=setTimeout(()=>controller.abort(),3500);
  try {
    const response=await fetch(`${base.replace(/\/$/,"")}/chat/completions`,{
      method:"POST",signal:controller.signal,
      headers:{"Content-Type":"application/json",Authorization:`Bearer ${key}`},
      body:JSON.stringify({model,temperature:0,response_format:{type:"json_object"},messages:[
        {role:"system",content:'Normalize the request to one permitted phrase: "modo cinema", "vou dormir", "apague as luzes", "abaixe a temperatura", "tranque a porta", "destranque a porta". If unclear or outside this list, return {"intent":"clarify"}. Return JSON only with an intent field. Never invent device actions.'},
        {role:"user",content:input.slice(0,500)}
      ]})
    });
    if(!response.ok) return null;
    const data=await response.json(); const content=data?.choices?.[0]?.message?.content;
    const parsed=JSON.parse(content); const phrase=String(parsed?.intent??"").toLocaleLowerCase("pt-BR").trim();
    return canonical.has(phrase)?phrase:null;
  } catch { return null; } finally { clearTimeout(timeout); }
}
