import { useDispatch } from "react-redux";
import { useState } from "react";
import { addContact } from "../../redux/contactsOps";
import css from "./ContactForm.module.css";

export default function ContactForm() {
    const dispatch = useDispatch();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    const handleSubmit = e => {
        e.preventDefault();

        if (!name.trim() || !phone.trim()) return;

        dispatch(addContact({ name, phone }));

        setName("");
        setPhone("");
    };

    return (
        <form className={css.form} onSubmit={handleSubmit}>

            <input
                className={css.input}
                type="text"
                placeholder="İsim-Soyisim"
                value={name}
                onChange={e => setName(e.target.value)}
            />

            <input
                className={css.input}
                type="text"
                placeholder="Telefon"
                value={phone}
                onChange={e => setPhone(e.target.value)}
            />

            <button className={css.button} type="submit">
                Ekle
            </button>
        </form>
    );
}