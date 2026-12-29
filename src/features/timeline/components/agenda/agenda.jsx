import * as Test from 'react-big-calendar/lib/addons/dragAndDrop/withDragAndDrop'

import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween'

import moment from 'moment'
import EventModal from '../modal-editing-event/modal-editing-event'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import { useState, cloneElement, useContext } from 'react'

import { authContext } from '../../../../contexts/AuthContext'
import { useProjects } from '../../../projects/hooks/use-project'
import getProjectEvents from '../../../../utils/project-events'

import styles from './agenda.module.css'
import '../../styles/calendar.css'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css'

const DragAndDropCalendar = Test.default.default(Calendar)
const localizer = momentLocalizer(moment)
dayjs.extend(isBetween)

function Agenda() {
    const { userID } = useContext(authContext)
    const { projects, loading, error } = useProjects(userID)

    const events = getProjectEvents(projects)

    const [selectedDay, setSelectedDay] = useState('')
    const [selectedEvents, setSelectedEvents] = useState([])
    const [isDateInfoOpen, setIsDateInfoOpen] = useState(false)

    const handleEventClose = () => {
        setSelectedDay(null)
        setIsDateInfoOpen(false)
    }

    function handleDateKeyDown(event, date) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            handleDateSelect({ start: date })
        }
    }

    function DateCellWrapper({ value, children }) {
        const hasEvent = events.some((event) =>
            dayjs(value).isBetween(
                event.start,
                event.end,
                'day',
                '[]'
            )
        )

        const today = dayjs().isSame(value, 'day')
        const isTabbable = hasEvent || today

        return cloneElement(children, {
            className: `${children.props.className} cell`,
            tabIndex: isTabbable ? 0 : null,

            onClick: (event) => {
                children.props.onClick?.(event)
                handleDateSelect({ start: value })
            },

            onKeyDown: (event) => {
                children.props.onKeyDown?.(event)
                handleDateKeyDown(event, value)
            },
            
            children: (
                <>
                    {children.props.children}
                    {hasEvent && <div className="dot" />}
                </>
            )
        })
    }

    const handleDateSelect = ({ start }) => {
        setIsDateInfoOpen(true)

        setSelectedDay(dayjs(start))

        const eventsThisDay = events.filter((event) =>
            dayjs(start).isBetween(
                dayjs(event.start),
                dayjs(event.end),
                'day',
                '[]'
            )
        )

        setSelectedEvents(eventsThisDay)
    }

    if (loading) return <p>Carregando...</p>

    if (error) return <p>Não foi possível carregar os eventos.</p>

    return (
        <div className={styles.agendaContainer}>
            <DragAndDropCalendar
                defaultDate={moment().toDate()}
                defaultView="month"
                events={events}
                localizer={localizer}
                selectable
                className={styles.agenda}
                getDrilldownView={() => null}
                onSelectSlot={handleDateSelect}
                components={{
                    dateCellWrapper: DateCellWrapper
                }}
            />

            {isDateInfoOpen &&
                <EventModal
                    day={dayjs(selectedDay)}
                    events={selectedEvents}
                    onClose={handleEventClose}
                />
            }
        </div>
    )
}

export default Agenda