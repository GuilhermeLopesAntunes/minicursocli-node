import { init } from "./commands/init.js"
import logger from "./logger.js"

export async function router(args){
    const command = args[0] || ""
    logger.info("Roteando aplicação")

    switch(command){
        case "init":
            await init()
            break
        default:
            logger.error("Comando Não Encontrado")
            break
    }
}