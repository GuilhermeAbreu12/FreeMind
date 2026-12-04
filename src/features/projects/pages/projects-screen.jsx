import Header from "../../../components/layout/header/header";
import Sidebar from "../../../components/layout/sidebar/sidebar";
import Main from "../../../components/layout/main/main";
import Field from "../../../components/ui/field/Field";
import Button from "../../../components/ui/button/button";
import ModalEditProject from '../components/modal-edit-project';

import { Link } from 'react-router-dom'
import { FiEdit3 } from "react-icons/fi";

import { ConvertDate } from "../../../utils/date-utils";
import { useState, useContext } from "react";

import { useProjects } from '../hooks/use-project';
import { useProjectTypes } from '../../catalogs/hooks/use-project-types';
import { useProjectStatuses } from '../../catalogs/hooks/use-project-statuses';
import { useFeatures } from '../../catalogs/hooks/use-features';
import { useMaintenancePlans } from '../../catalogs/hooks/use-maintenance-plans';
import { useClients } from "../../catalogs/hooks/use-clients";

import { getProjects } from "../services/project-service";

import { authContext } from "../../../contexts/AuthContext";

import '../../../styles/App.css'
import mainStyles from '../../../components/layout/main/main.module.css'
import buttonStyles from '../../../components/ui/button/button.module.css'
import tableStyles from '../../../components/layout/table/table.module.css'

function ProjectsScreen(){
    const { userID } = useContext(authContext)
    const { projectTypes: availableProjectTypes } = useProjectTypes();
    const { projectStatuses: availableProjectStatuses } = useProjectStatuses();
    const { features: availableFunctionalities } = useFeatures();
    const { maintenancePlans: availableMaintenancePlans } = useMaintenancePlans()
    const { clients: availableClients } = useClients(userID);

    const [ modalStatus, setModalStatus ] = useState(false)
    const [ selectedProject, setSelectedProject ] = useState()
    const { projects: availableProjects } = useProjects(userID)

    async function handleProjectSaved() {
        await getProjects(userID);
    }

    return(<>
        <Header />
        <Sidebar />
        <Main className="mainSideBetween">
            <div className={`${mainStyles.mainContent} ${mainStyles.mainContentOneElement}`}>
                <Link to='/createProject' className={buttonStyles.primaryBtn}>Criar novo projeto</Link>
                <h1 className="sectionTitle">Seus projetos</h1>
                <div className={tableStyles.tableContainer}>
                    <table className={tableStyles.table}>
                        <thead>
                            <tr className={tableStyles.tr}>
                                <th className={tableStyles.th}>Nome</th>
                                <th className={tableStyles.th}>Cliente</th>
                                <th className={tableStyles.th}>Tipo</th>
                                <th className={tableStyles.th}>Status</th>
                                <th className={tableStyles.th}>Prazo final</th>
                                <th className={tableStyles.th}>Descrição</th>
                                <th className={tableStyles.th}>Editar</th>
                            </tr>
                        </thead>
                        <tbody className={tableStyles.tbody}>
                            {availableProjects.length > 0 ? (
                                availableProjects.map((project) => {
                                    const deadline = ConvertDate(project.delivery_date);
                                    return ( 
                                        <tr key={project.id} className={tableStyles.tr} tabIndex={0}>
                                            <td className={tableStyles.td}>{project.name}</td>
                                            <td className={tableStyles.td}>{project.client?.name || 'Cliente não encontrado'}</td>
                                            <td className={tableStyles.td}>
                                                {project.project_type?.name || 'Não informado'}
                                            </td>

                                            <td className={tableStyles.td}>
                                                {project.project_status?.name || 'Não informado'}
                                            </td>
                                            <td className={tableStyles.td}>
                                            {
                                                `${deadline.day}`+
                                                `/${String(deadline.unconvertedMonth).padStart(2, '0')}`+
                                                `/${deadline.year}`
                                            }
                                            </td>
                                            <td className={tableStyles.td}>
                                                <Field name='projectDescription'>
                                                    <textarea name="projectDescription" rows='1' value={project.description} disabled  />
                                                </Field>
                                            </td>
                                            <td className={tableStyles.td}>
                                                <Button className={'btnEdit'} 
                                                    onClick={() => {
                                                        setModalStatus(true), 
                                                        setSelectedProject(project)
                                                    }}>
                                                    <FiEdit3 className={tableStyles.btnEditIcon}/>
                                                </Button>
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan={7} className={tableStyles.td}>
                                        Nenhum projeto cadastrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    {modalStatus && 
                        <ModalEditProject 
                            project={selectedProject}
                            clients={availableClients}
                            projectTypes={availableProjectTypes}
                            projectStatuses={availableProjectStatuses}
                            userId={userID}
                            onClose={() => setModalStatus(false)}
                            onSaved={handleProjectSaved} />
                    }
                </div>
            </div>       
        </Main>
    </>);
}
export default ProjectsScreen