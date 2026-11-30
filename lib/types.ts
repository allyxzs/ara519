export type Device = { id:string; name:string; area:string; kind:"light"|"climate"|"lock"|"sensor"; state:string; detail:string; icon:string; online:boolean };
export type Action = { id:string; label:string; deviceId:string; value:string; critical?:boolean };
export type ParsedCommand = { intent:"scene"|"action"|"clarify"; reply:string; actions:Action[]; requiresConfirmation:boolean; reason?:string };
