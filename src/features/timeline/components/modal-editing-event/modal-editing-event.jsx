import styles from './modal-editing-event.module.css'
import buttonStyles from '../../../../components/ui/button/button.module.css'
import dayjs from 'dayjs'
import { getDayOfWeek } from '../../../../mocks/utils/date-utils'

const EventModal = ({day, events, onClose}) => {
    const dayOfTheWeek = getDayOfWeek(day)
    
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modal}>
                <h2 className={styles.eventTitle}>{day.format("DD")}</h2>
                <p className={styles.eventDayOfTheWeek}>{dayOfTheWeek}</p>
                <p>Eventos do dia:</p>
                <br />
                <ul className={`${styles.ul} ${styles.eventsContainer}`}>
                {events && 
                    events.map((event) => (<>
                        <div key={event.Id} className={styles.eventCard}>
                            <p>{event.title}</p>
                            <div className={styles.eventInfoPeriod}>
                                <ul className={styles.ul}>
                                    {dayjs(event.start).format("DD/MM")} <span> ➡ </span>
                                    {dayjs(event.end).format("DD/MM")}
                                </ul>
                            </div>
                            <span><p className={styles.eventDescription}>{event.desc}</p></span>
                        </div>
                    </>))
                }
                </ul>
            </div>
            <button tabIndex={1} onClick={onClose} className={buttonStyles.btnClose}>Fechar</button>
        </div>
    );
}

export default EventModal
