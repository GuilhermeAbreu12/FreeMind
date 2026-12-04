import { useEffect, useState } from 'react';

import { authContext } from '../../../contexts/AuthContext'
import { useContext } from 'react';

import Header from "../../../components/layout/header/header";
import Main from "../../../components/layout/main/main";
import Sidebar from "../../../components/layout/sidebar/sidebar";
import Button from '../../../components/ui/button/button';
import styles from '../styles/project-settings.module.css';

import ConfigurableOptionsSection from "../components/configurable-options-section";
import FunctionalityPricesSection from "../components/functionality-prices-section";
import MaintenancePlansSection from "../components/maintenance-plans-section";

import { useProjectTypes } from '../../catalogs/hooks/use-project-types';
import { useProjectStatuses } from '../../catalogs/hooks/use-project-statuses';
import { useFeatures } from '../../catalogs/hooks/use-features';
import { useMaintenancePlans } from '../../catalogs/hooks/use-maintenance-plans';

import { getProjectTypes } from '../../catalogs/services/project-type-service';
import { getProjectStatuses } from '../../catalogs/services/project-status-service';
import { getFeatures } from '../../catalogs/services/features-price-service';
import { getMaintenancePlans } from '../../catalogs/services/maintenance-plans-service';

import { saveProjectTypes } from '../../catalogs/services/project-type-service';
import { saveProjectStatuses } from '../../catalogs/services/project-status-service';
import { saveFeatures } from '../../catalogs/services/features-price-service';
import { saveMaintenancePlans } from '../../catalogs/services/maintenance-plans-service';

function ProjectSettingsScreen() {
    const { userID } = useContext(authContext)
    const { projectTypes: availableProjectTypes } = useProjectTypes();
    const { projectStatuses: availableProjectStatuses } = useProjectStatuses();
    const { features: availableFunctionalities } = useFeatures();
    const { maintenancePlans: availableMaintenancePlans } = useMaintenancePlans()
    
    const [ projectTypes, setProjectTypes ] = useState(availableProjectTypes);
    const [ projectStatuses, setProjectStatuses ] = useState(availableProjectStatuses);
    const [ functionalities, setFunctionalities ] = useState(availableFunctionalities);
    const [ maintenancePlans, setMaintenancePlans ] = useState(availableMaintenancePlans);

    useEffect(() => {
        setProjectTypes(availableProjectTypes);
        setProjectStatuses(availableProjectStatuses);
        setFunctionalities(availableFunctionalities);
        setMaintenancePlans(availableMaintenancePlans);
    }, [availableProjectTypes, availableProjectStatuses, availableFunctionalities, availableMaintenancePlans]);

    function handleAddPlan(data) {
        setMaintenancePlans(previous => [
            ...previous,
            {
                id: null,
                ...data
            },
        ]);
    }

    function handleUpdatePlan(id, data) {
        setMaintenancePlans(previous =>
            previous.map(plan =>
                plan.id === id
                    ? { ...plan, ...data }
                    : plan
            )
        );
    }

    function handleRemovePlan(id) {
        setMaintenancePlans(previous =>
            previous.filter(plan => plan.id !== id)
        );
    }

    function addOption(setOptions, name) {
        setOptions(previous => [
            ...previous,
            {
                id: null,
                name,
                code: name.toLowerCase().replace(/\s+/g, '-'),
                is_default: false,
                is_active: true
            }
        ]);
    }
    
    function deleteOption(options, setOptions, id) {
        options.map((option)=> {
            if (option.id === id && option.is_default === false){
                setOptions(previous =>
                    previous.filter((option) => option.id !== id)
                )
            }
        })
    }

    function handleAddFunctionality(data) {
        setFunctionalities(previous => [
            ...previous,
            {
                ...data,    
                id: null,
                tempId: crypto.randomUUID()
                
            }
        ]);
    }
    
    function handleUpdateFunctionality(id, updatedData) {
        setFunctionalities(previous =>
            previous.map(functionality =>
                (functionality.id ?? functionality.tempId) === id
                    ? { ...functionality, ...updatedData }
                    : functionality
            )
        );
    }

    function handleRemoveFunctionality(id) {
        setFunctionalities(previous =>
            previous.filter(
                functionality =>
                    (functionality.id ?? functionality.tempId) !== id
            )
        );
    }

    function cancelChanges(){
        setProjectTypes(availableProjectTypes)
        setFunctionalities(availableFunctionalities)
        setMaintenancePlans(availableMaintenancePlans)
        setProjectStatuses(availableProjectStatuses)
        alert("Alterações canceladas!")
    }


    async function saveChanges(){
        try {
            // Salvar os dados
            await saveProjectTypes(
                availableProjectTypes,
                projectTypes,
                userID
            );
            await saveProjectStatuses(
                availableProjectStatuses,
                projectStatuses,
                userID
            );
            await saveFeatures(
                availableFunctionalities,
                functionalities,
                userID
            )
            await saveMaintenancePlans(
                availableMaintenancePlans,
                maintenancePlans,
                userID
            )

            // Buscar novamente os dados atualizados
            const updatedTypes = await getProjectTypes();
            const updatedStatuses = await getProjectStatuses();
            const updatedFunctionalities = await getFeatures();
            const updatedMaintenancePlans = await getMaintenancePlans();

            setProjectTypes(updatedTypes);
            setProjectStatuses(updatedStatuses);
            setFunctionalities(updatedFunctionalities);
            setMaintenancePlans(updatedMaintenancePlans);

            alert("Alterações salvas!");
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar as alterações.");
        }
    }

    return (
        <>
            <Header />
            <Sidebar />

            <Main className='mainSpaceAround'>
                <div>
                    <h1 className='sectionTitle'>Configurações de projetos</h1>
                    <p className='sectionSubtitle'>Personalize os campos e valores usados ao cadastrar seus projetos.</p>

                    <ConfigurableOptionsSection
                        title="Tipos de projeto"
                        description="Gerencie os tipos de projetos disponíveis."
                        options={projectTypes}
                        addButtonLabel={"Adicionar tipo"}
                        onAdd={name => addOption(setProjectTypes, name)}
                        onRemove={(id) => deleteOption(projectTypes, setProjectTypes, id)}
                        />

                    <ConfigurableOptionsSection
                        title="Status dos projetos"
                        description="Gerencie os status disponíveis para seus projetos."
                        options={projectStatuses}
                        addButtonLabel={"Adicionar status"}
                        onAdd={name => addOption(setProjectStatuses, name)}
                        onRemove={(id) => deleteOption(projectStatuses, setProjectStatuses, id)}
                    />

                    <FunctionalityPricesSection
                        functionalities={functionalities}
                        onAdd={handleAddFunctionality}
                        onUpdate={handleUpdateFunctionality}
                        onRemove={handleRemoveFunctionality}
                    />

                    <MaintenancePlansSection
                        plans={maintenancePlans}
                        onAdd={handleAddPlan}
                        onUpdate={handleUpdatePlan}
                        onRemove={handleRemovePlan}
                    />
                    <div className={styles.containerSaveChangesBtn}>
                        <Button className={styles.cancelChangesButton} onClick={cancelChanges}>Cancelar alterações</Button>
                        <Button className={styles.addFunctionalityButton} onClick={saveChanges}>Salvar alterações</Button>
                    </div>
                </div>
            </Main>
        </>
    );
}

export default ProjectSettingsScreen;