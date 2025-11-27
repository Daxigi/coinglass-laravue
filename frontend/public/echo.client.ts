// import {defineNuxtPlugin, useRuntimeConfig} from 'app'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

export default defineNuxtPlugin((nuxtApp) => {
    // TRUCO: Agregamos 'as any' para que deje de molestar con los tipos
    const config = useRuntimeConfig() as any 

    (window as any).Pusher = Pusher

    const echo = new Echo({
        broadcaster: 'reverb',
        key: config.public.reverbKey,     // Ahora TS no se quejará aquí
        wsHost: config.public.reverbHost, // Ni aquí
        wsPort: config.public.reverbPort ?? 8080,
        wssPort: config.public.reverbPort ?? 8080,
        forceTLS: (config.public.reverbScheme === 'https'),
        enabledTransports: ['ws', 'wss'],
    })

    return {
        provide: {
            echo: echo
        }
    }
})