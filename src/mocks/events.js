import { PROJECTS } from './projects'
import { ConvertDate } from '../utils/date-utils';
const DefaultEvents = [

    ...PROJECTS.map(project => {
        const { day, unconvertedMonth, year } = ConvertDate(project.Deadline);

        return {
            id: project.Id,
            title: project.Name,
            start: new Date(Number(year), Number(unconvertedMonth) - 1, Number(day)),
            end: new Date(Number(year), Number(unconvertedMonth) - 1, Number(day)),
            desc: project.Description,
            tipo: 'projeto'
        }
    }),
    {
        id: 1,
        title: 'Evento 1',
        start: new Date(2026,7,4,20,0),
        end: new Date(2026,7,6,21,0),
        desc: 'eventinho legal que eu vou',
        tipo: 'atividade'
    },
    {
        id: 2,
        title: 'Evento 2',
        start: new Date(2026,7,4,20,0),
        end: new Date(2026,7,6,21,0),
        desc: 'eventinho legal que eu vou',
        tipo: 'atividade'
    },
]

export default DefaultEvents
