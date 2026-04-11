import { useSelector, useDispatch } from "react-redux";
import { selectFilteredContacts } from "../../redux/contactsSlice";
import { deleteContact } from "../../redux/contactsOps";
import css from "./ContactList.module.css";

export default function ContactList() {
    const dispatch = useDispatch();
    const contacts = useSelector(selectFilteredContacts);

    return (
        <ul className={css.list}>
            {contacts.map(c => (
                <li key={c.id} className={css.item}>
                    <p>{c.name}</p>
                    <p>{c.phone}</p>
                    <button
                        className={css.button}
                        onClick={() => dispatch(deleteContact(c.id))}
                    >
                        Sil
                    </button>
                </li>
            ))}
        </ul>
    );
}