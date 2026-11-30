import type { Action, ParsedCommand } from "./types";
const action=(id:string,label:string,deviceId:string,value:string,critical=false):Action=>({id,label,deviceId,value,critical});
export function interpretCommand(raw:string):ParsedCommand {
 const text=raw.trim().toLocaleLowerCase("pt-BR");
 if(!text) return {intent:"clarify",reply:"Me diga o que você gostaria de ajustar.",actions:[],requiresConfirmation:false};
 if(/\b(destranc|desbloque|abre? a porta|abrir a porta|desarma|desativar alarme)\b/.test(text)) return {intent:"action",reply:"Posso destrancar a porta de entrada. Por segurança, preciso da sua confirmação.",actions:[action("unlock","Destrancar porta de entrada","front-door","Destrancada",true)],requiresConfirmation:true,reason:"Destrancar uma porta altera a segurança física da casa."};
 if(/\b(tranca|tranque|feche|fechar)\b.*\b(porta|tudo)\b/.test(text)) return {intent:"action",reply:"Vou trancar a porta de entrada.",actions:[action("lock","Trancar porta de entrada","front-door","Trancada")],requiresConfirmation:false};
 if(/\b(modo cinema|cinema|filme|assistir)\b/.test(text)) return {intent:"scene",reply:"Modo Cinema pronto: luzes suaves, cortinas fechadas e ar em conforto.",actions:[action("dim","Luz da sala","living-light","20%"),action("curtains","Cortinas da sala","curtains","Fechadas"),action("ac","Ar-condicionado","living-climate","23 °C")],requiresConfirmation:false};
 if(/\b(vou dormir|boa noite|modo dormir|hora de dormir)\b/.test(text)) return {intent:"scene",reply:"Rotina Boa noite ativada. Luzes apagadas, temperatura confortável e porta trancada.",actions:[action("lights-off","Luzes da casa","all-lights","Apagadas"),action("ac-night","Ar-condicionado","living-climate","24 °C"),action("lock","Porta de entrada","front-door","Trancada")],requiresConfirmation:false};
 if(/\b(apaga|apagar|desliga|desligar)\b.*\b(luz|luzes)\b/.test(text)) return {intent:"action",reply:"Certo, vou apagar as luzes.",actions:[action("lights-off","Luzes da casa","all-lights","Apagadas")],requiresConfirmation:false};
 if(/\b(liga|ligar|acende|acender)\b.*\b(luz|luzes)\b/.test(text)) return {intent:"action",reply:"Quais luzes você quer acender: sala, quarto ou todas?",actions:[],requiresConfirmation:false};
 if(/\b(mais frio|esfria|abaix[ae].*temperatura|ar.*frio)\b/.test(text)) return {intent:"action",reply:"Vou ajustar o ar para 21 °C.",actions:[action("ac-cool","Ar-condicionado","living-climate","21 °C")],requiresConfirmation:false};
 return {intent:"clarify",reply:"Não entendi com segurança. Você pode dizer, por exemplo, “modo cinema”, “vou dormir” ou “apague as luzes”?",actions:[],requiresConfirmation:false};
}
