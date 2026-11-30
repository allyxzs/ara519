import mqtt from "mqtt";
import type { Action } from "./types";
/** Publish only allow-listed, already interpreted actions. An absent broker keeps the demo offline. */
export async function publishActions(actions:Action[]) {
 const url=process.env.MQTT_URL;
 if(!url || !actions.length) return;
 const client=mqtt.connect(url,{username:process.env.MQTT_USERNAME,password:process.env.MQTT_PASSWORD,connectTimeout:2500,reconnectPeriod:0});
 await new Promise<void>((resolve,reject)=>{
  const timer=setTimeout(()=>{client.end(true);reject(new Error("MQTT connection timed out"));},3000);
  client.once("connect",()=>{
   const prefix=process.env.MQTT_TOPIC_PREFIX||"ara519";
   let pending=actions.length;
   for(const item of actions) client.publish(`${prefix}/action/${item.deviceId}`,JSON.stringify({action:item.id,value:item.value,at:new Date().toISOString()}),{qos:1},err=>{
    if(err){clearTimeout(timer);client.end(true);reject(err);return;} if(--pending===0){clearTimeout(timer);client.end();resolve();}
   });
  });
  client.once("error",err=>{clearTimeout(timer);client.end(true);reject(err);});
 });
}
