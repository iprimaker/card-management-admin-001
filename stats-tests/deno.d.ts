declare const Deno:{env:{get(name:string):string|undefined};serve(callback:(request:Request)=>Promise<Response>|Response):void};
