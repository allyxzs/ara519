import { NextRequest, NextResponse } from "next/server";
import { interpretCommand } from "@/lib/command";
import { publishActions } from "@/lib/mqtt";
import { interpretAmbiguousCommand } from "@/lib/llm";
import { runHomeAssistantActions } from "@/lib/home-assistant";
export async function POST(req:NextRequest) {
 try {
  const {text,confirmed}=await req.json();
  let parsed=interpretCommand(String(text??""));
  if(parsed.intent==="clarify") {
   const normalized=await interpretAmbiguousCommand(String(text??""));
   if(normalized) parsed=interpretCommand(normalized);
  }
  if(parsed.requiresConfirmation && !confirmed) return NextResponse.json({...parsed,applied:false});
  if(parsed.actions.some(a=>a.critical) && confirmed!==true) return NextResponse.json({ ...parsed, applied:false, requiresConfirmation:true });
  await Promise.all([publishActions(parsed.actions),runHomeAssistantActions(parsed.actions)]);
  const integrated=Boolean(process.env.MQTT_URL || (process.env.HOME_ASSISTANT_URL && process.env.HOME_ASSISTANT_TOKEN));
  return NextResponse.json({...parsed,applied:parsed.actions.length>0,mode:integrated?"connected":"local"});
 } catch { return NextResponse.json({error:"Não foi possível processar o comando."},{status:400}); }
}
