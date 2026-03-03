import readline from 'readline'
import {config} from "dotenv"
import env from 'env-var'
import chalk from 'chalk'
config()

const leer = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const port = env.get('PORT').required().asPortNumber()
const un = env.get('USERNAMEIS').required().asString()
const contra = env.get('PASSWORD').required().asInt()

console.log(`${port}\n${un},\n${contra}`)



function inicio(){
    // let user
    // let contras

    leer.question('Introduzca su nombre de usuario: ',nombre=>{
        leer.question('Introduzca su contraseña: ',clave=>{
                if(nombre===un && parseInt(clave)===contra ){
                    console.log(chalk.green('Inicio correcto'))
                    console.log('El nombre de usuario es string y la clave es numerica')
                }else{
                    if(nombre !==un){
                        console.log(chalk.red('Nombre de usuario incorrecto'))
                        console.log(chalk.red('Inicio de sesión incorrecto'))
                    }else{
                        console.log(chalk.red('Contraseña incorrecta'))
                        console.log(chalk.red('Inicio de sesión incorrecto'))
                    }
                    inicio()
                }
        } )
    } )
    
}

inicio()

