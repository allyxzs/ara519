import type { Action } from "./types";
const devices:Record<string,string|undefined>={
  "living-light":process.env.HA_ENTITY_LIVING_LIGHT,
  "bed-light":process.env.HA_ENTITY_BED_LIGHT,
  "living-climate":process.env.HA_ENTITY_LIVING_CLIMATE,
  "front-door":process.env.HA_ENTITY_FRONT_DOOR,
  "curtains":process.env.HA_ENTITY_CURTAINS,
  "all-lights":process.env.HA_ENTITY_ALL_LIGHTS,
};
const allowed:Record<string,{domain:string;service:string;data:(a:Action)=>Record<string,unknown>}>= {
  dim:{domain:"light",service:"turn_on",data:a=>({brightness_pct:Number.parseInt(a.value)||20})},
  curtains:{domain:"cover",service:"close_cover",data:()=>({})},
  ac:{domain:"climate",service:"set_temperature",data:a=>({temperature:Number.parseInt(a.value)||23})},
  "ac-night":{domain:"climate",service:"set_temperature",data:a=>({temperature:Number.parseInt(a.value)||24})},
  "ac-cool":{domain:"climate",service:"set_temperature",data:a=>({temperature:Number.parseInt(a.value)||21})},
  "lights-off":{domain:"light",service:"turn_off",data:()=>({})},
  lock:{domain:"lock",service:"lock",data:()=>({})},
  unlock:{domain:"lock",service:"unlock",data:()=>({})},
};
export async function runHomeAssistantActions(actions:Action[]) {
  const url=process.env.HOME_ASSISTANT_URL, token=process.env.HOME_ASSISTANT_TOKEN;
  if(!url || !token) return;
  for(const action of actions) {
    const service=allowed[action.id], entity=devices[action.deviceId];
    if(!service || !entity) continue;
    const controller=new AbortController(); const timeout=setTimeout(()=>controller.abort(),3500);
    try {
      const response=await fetch(`${url.replace(/\/$/,"")}/api/services/${service.domain}/${service.service}`,{
        method:"POST",signal:controller.signal,
        headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},
        body:JSON.stringify({entity_id:entity,...service.data(action)})
      });
      if(!response.ok) throw new Error(`Home Assistant rejected ${action.id}`);
    } finally {clearTimeout(timeout);}
  }
}
