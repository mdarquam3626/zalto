import './Contact.css'
import Header from '../Headers/Header'

const Contact = () => {
    return (
        <>
            <Header />
            <div className='big-contact-container'>
                <div className='contact-container'>
                    <h1 className='header-title'>Contact Details</h1>
                    <ul className='header-items'>
                        <li>Contact No. : <span className='list-items'>+91 [PHONE_NUMBER]</span></li>
                        <li>Email : <span className='list-items'>[EMAIL_ADDRESS]</span></li>
                        <li>Whatsapp : <span className='list-items'>[WHATSAPP_NUMBER]</span></li>
                        <li>Customer Care : <span className='list-items'>[CUSTOMER_CARE_NUMBER]</span></li>
                        <li>Customer Care Email : <span className='list-items'>[CUSTOMER_CARE_EMAIL]</span></li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Contact;