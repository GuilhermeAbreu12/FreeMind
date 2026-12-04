import Header from '../../../components/layout/header/header'
import SideBar from '../../../components/layout/sidebar/sidebar'
import Main from '../../../components/layout/main/main'
import Button from '../../../components/ui/button/button';
import ModalEditClient from '../components/modal-edit-client';

import { FiEdit3 } from "react-icons/fi";
import { useState, useContext } from 'react';
import { authContext } from '../../../contexts/AuthContext';
// Importar estilos
import '../../../styles/App.css'
import mainStyles from '../../../components/layout/main/main.module.css'
import tableStyles from '../../../components/layout/table/table.module.css'

import { useClients } from '../../catalogs/hooks/use-clients';

function ClientsScreen(){
    const { userID } = useContext(authContext)
    const { clients: availableClients, refreshClients } = useClients(userID)

    const [ modalStatus, setModalStatus ] = useState(false)
    const [ selectedClient, setSelectedClient ] = useState()

    return(<>
        <Header />
        <SideBar />
        <Main className='mainSideBetween'>
            <div className={mainStyles.nulo}></div>
            <div className={`${mainStyles.mainContent} ${mainStyles.mainContentOneElement}`}>
                <h1 className='sectionTitle'>Seus clientes</h1>
                <div className={tableStyles.tableContainer}>
                    <table className={tableStyles.table}>
                        <thead>
                            <tr className={tableStyles.tr}>
                                <th className={tableStyles.th}>Nome</th>
                                <th className={tableStyles.th}>Tipo</th>
                                <th className={tableStyles.th}>Email</th>
                                <th className={tableStyles.th}>Telefone</th>
                                <th className={tableStyles.th}>Responsável</th>
                                <th className={tableStyles.th}>Nº Projetos</th>
                                <th className={tableStyles.th}>Editar</th>
                            </tr>
                        </thead>
                        <tbody className={tableStyles.tbody}>
                            {availableClients.length > 0 ? (
                                availableClients.map((client) => (
                                    <tr key={client.id} className={tableStyles.tr} tabIndex={0}>
                                        <td className={tableStyles.td}>{client.name}</td>
                                        <td className={tableStyles.td}>{client.client_type}</td>
                                        <td className={tableStyles.td}>{client.email}</td>
                                        <td className={tableStyles.td}>{client.phone}</td>
                                        <td className={tableStyles.td}>{client.responsible_name}</td>
                                        <td className={tableStyles.td}>{client.projectsCount}</td>
                                        <td className={tableStyles.td}>
                                            <Button
                                                className="btnEdit"
                                                onClick={() => {
                                                    setModalStatus(true);
                                                    setSelectedClient(client);
                                                }}
                                            >
                                                <FiEdit3 className={tableStyles.btnEditIcon} />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className={tableStyles.td}>
                                        Nenhum cliente cadastrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    {modalStatus && <ModalEditClient client={selectedClient} userId={userID} onUpdated={refreshClients} onClose={() => setModalStatus(false)} />}
                </div>
            </div>

        </Main>
    </>)
}
export default ClientsScreen;