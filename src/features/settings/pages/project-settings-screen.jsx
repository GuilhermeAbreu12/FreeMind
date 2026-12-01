import { useState } from 'react';

import Header from "../../../components/layout/header/header";
import Main from "../../../components/layout/main/main";
import Sidebar from "../../../components/layout/sidebar/sidebar";

import ConfigurableOptionsSection from "../components/configurable-options-section";
import FunctionalityPricesSection from "../components/functionality-prices-section";
import MaintenancePlansSection from "../components/maintenance-plans-section";

import mainStyles from '../../../components/layout/main/main.module.css'

import {
    PROJECT_TYPES,
    PROJECT_STATUSES,
    FUNCTIONALITY_PRICES,
    MAINTENANCE_PLANS
} from "../../../mocks/form-options";

function ProjectSettingsScreen() {
    const [projectTypes, setProjectTypes] = useState(PROJECT_TYPES);
    const [projectStatuses, setProjectStatuses] = useState(PROJECT_STATUSES);
    const [functionalities, setFunctionalities] = useState(FUNCTIONALITY_PRICES);
    const [plans, setPlans] = useState(MAINTENANCE_PLANS);

    function handleAddPlan(data) {
        setPlans(previous => [
            ...previous,
            {
                id: Date.now(),
                ...data
            }
        ]);
    }

    function handleUpdatePlan(id, data) {
        setPlans(previous =>
            previous.map(plan =>
                plan.id === id
                    ? { ...plan, ...data }
                    : plan
            )
        );
    }

    function handleRemovePlan(id) {
        setPlans(previous =>
            previous.filter(plan => plan.id !== id)
        );
    }

    console.log(projectTypes)
    function addOption(setOptions, name) {
        setOptions(previous => [
            ...previous,
            {
                id: Date.now(),
                name,
                code: name.toLowerCase().replace(/\s+/g, '-'),
                isDefault: false,
                isActive: true
            }
        ]);
    }
    
    function deleteOption(options, setOptions, id) {
        options.map((option)=> {
            if (option.id === id && option.isDefault === false){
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
                id: Date.now(),
                ...data,
                description: ''
            }
        ]);
    }
    
    function handleUpdateFunctionality(id, updatedData) {
        setFunctionalities(previous =>
            previous.map(functionality =>
                functionality.id === id
                    ? { ...functionality, ...updatedData }
                    : functionality
            )
        );
    }

    function handleRemoveFunctionality(id) {
        setFunctionalities(previous =>
            previous.filter(functionality => functionality.id !== id)
        );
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
                        plans={plans}
                        onAdd={handleAddPlan}
                        onUpdate={handleUpdatePlan}
                        onRemove={handleRemovePlan}
                    />
                </div>
            </Main>
        </>
    );
}

export default ProjectSettingsScreen;