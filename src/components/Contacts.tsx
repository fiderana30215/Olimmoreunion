import { Clock10, MapPin, NotebookTabs } from "lucide-react"
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { supabase } from "../utils/supabase/client";

const schema = yup.object().shape({
    name: yup.string().required("Le nom est requis"),
    email: yup.string().email("Email invalide").required("L'email est requis"),
    phone: yup
        .string()
        .min(6, "Numéro de téléphone trop court")
        .required("Le numéro de téléphone est requis")
        .test(
            "is-mg-phone",
            "Seuls les numéros malgaches (+261) sont autorisés",
            value => !!value && value.startsWith("261") && value.length >= 9
        ),
    sujet: yup.string().required("Le sujet est requis"),
    message: yup.string().required("Le message est requis"),
});

export default function Contacts() {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = async (data: { name: any; email: any; phone: any; sujet: any; message: any; }) => {
        const { error } = await supabase.from("contacts").insert({
            name: data.name,
            email: data.email,
            phone: data.phone,
            sujet: data.sujet,
            message: data.message,
        });

        if (error) {
            console.error("Erreur lors de l'enregistrement du contact :", error.message);
            alert("Une erreur s'est produite. Veuillez réessayer.");
        } else {
            alert("Message envoyé ! Nous vous contacterons bientôt.");
            window.location.reload();
        }
    };

    return (
        <>
            <div id="contact" className="w-auto h-auto relative overflow-hidden flex justify-center items-center bg-gradient-to-br from-[#3D3D3D] via-[#2A2B2D] to-[#3D3D3D]">
                <div className="w-full h-auto mx-5 md:mx-20 my-10 flex gap-5 flex-col md:flex-row justify-stretc z-40">
                    
                    <div className="w-full">

                        <div className="py-10 font-black text-xl text-accent-gold">
                            Nos Coordonnées
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            <div className="col-span-1 flex">
                                <div className="text-white">
                                    <MapPin size={50} />
                                </div>
                                <div className="w-full space-y-3 text-base text-c2">
                                    <div className="text-lg font-bold border-b-2 border-c2">
                                        Lot
                                    </div>
                                    <div>
                                        Au 2ème étage d'un bâtiment R+3
                                        16A Imerinafovoany, Talatamaty
                                    </div>
                                </div>
                            </div>
                        
                            <div className="col-span-1 flex">
                                <div className="text-white">
                                    <Clock10 size={50} />
                                </div>
                                <div className="w-full space-y-3 flex flex-col text-base text-c2">
                                    <div className="text-lg font-bold border-b-2 border-c2">
                                        Heures D'ouvertures
                                    </div>
                                    <div className="flex flex-col">                                
                                        <a href="#"><b>Lundi - Vendredi :</b> 8h00 - 17h00</a>
                                        <a href="#"><b>Samedi :</b> 8h00 - 12h00</a>
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-1 flex">
                                <div className="text-white">
                                    <NotebookTabs size={50} />
                                </div>
                                <div className="w-full space-y-3 flex flex-col text-base text-c2">
                                    <div className="text-lg font-bold border-b-2 border-c2">
                                        Nos Contacts
                                    </div>
                                    <div className="flex flex-col">                                
                                        <a href="tel: +261 32 01 205 10"><b>Accueil :</b> +261 32 01 205 10</a>
                                        <a href="tel: +261 32 01 205 11"><b>Davis :</b> +261 32 01 205 11</a>
                                        <a href="tel: +261 32 01 205 13"><b>Soafara :</b> +261 32 01 205 13</a>
                                        <a href="tel: +261 32 01 205 14"><b>Eugène :</b> +261 32 01 205 14</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>

                     <div className="w-full py-10">
                        <div className="w-auto py-5 px-8 space-y-5 rounded-3xl hover:shadow-2xl hover:-translate-y-2 bg-white/20 transition-all duration-300">
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="w-full space-y-4 text-white/20 text-lg"
                        >

                            <div className="pb- 5 font-black text-xl text-accent-gold">
                                Envoyez-nous un message
                            </div>                            
                            
                            <div>
                                <input 
                                    type="text"
                                    {...register("name")} 
                                    placeholder="Votre Nom" 
                                    className="w-full px-3 py-2 rounded-lg outline-none bg-white/10 focus:bg-white/30 hover:ring-accent-gold ring-1 ring-white/20 focus:ring-accent-gold text-white text-lg transition duration-150"
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                )}
                            </div>

                            <div>
                                <input 
                                    type="text" 
                                    {...register("email")}
                                    placeholder="Votre adresse email" 
                                    className="w-full px-3 py-2 rounded-lg outline-none bg-white/10 focus:bg-white/30 hover:ring-accent-gold ring-1 ring-white/20 focus:ring-accent-gold text-white text-lg transition duration-150"
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="rounded-lg bg-white/10 focus-within:bg-white/30 hover:ring-accent-gold ring-1 ring-white/20 focus:ring-accent-gold">
                                <Controller
                                    name="phone"
                                    control={control}
                                    render={({ field }) => (
                                    <PhoneInput
                                        {...field}
                                        masks={{ mg: ".. .. ... .." }}
                                        placeholder="Numéro de téléphone (+261 seulement)"
                                        inputClass=" py-5 text-white transition duration-150"
                                        inputStyle={{
                                            width : '100%',
                                            background: 'none',
                                            border: 'none'
                                        }}
                                        buttonClass="!hidden"
                                    />
                                    )}
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                )}
                            </div>

                            <div>
                                <select
                                    {...register("sujet")}
                                    className="w-full p-2 border bg-gray-500 border-gray-300 rounded text-white "
                                    defaultValue=""
                                >
                                    <option className="text-white" value="" disabled>
                                    -- Sélectionner un sujet --
                                    </option>
                                    <option value="Demande de publication de bien">Demande de publication de bien</option>
                                    <option value="Simple message">Simple message</option>
                                    <option value="Demande d'information">Demande d'information</option>
                                    <option value="Prise de rendez-vous">Prise de rendez-vous</option>
                                    <option value="Réclamation">Réclamation</option>
                                    <option value="Autre">Autre</option>
                                </select>
                                {errors.sujet && (
                                    <p className="text-red-500 text-sm mt-1">{errors.sujet.message}</p>
                                )}
                            </div>

                            <div>
                                <textarea
                                    {...register("message")}
                                    placeholder="Votre message"
                                    rows={4}className="w-full px-3 py-2 rounded-lg outline-none bg-white/10 focus:bg-white/30 hover:ring-accent-gold ring-1 ring-white/20 focus:ring-accent-gold text-white text-lg transition duration-150"
                                />
                                {errors.message && (
                                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                                )}
                            </div>

                            <button type="submit" className="w-full py-2 rounded-xl bg-accent-gold hover:ring-accent-gold hover:opacity-95 hover:-translate-y-2 text-center text-white text-lg transition-all duration-300 cursor-pointer">Envoyer le message</button>

                        </form>
                        </div>
                        
                    </div>

                </div>

                <div className='w-full h-150 bg-c0/20 scale-110 transition-all duration-500 absolute -rotate-3 top-15 z-20'>
                </div>
                
            </div>
            
        </>
    )
}