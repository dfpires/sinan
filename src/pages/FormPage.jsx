import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, CheckCircle } from 'lucide-react';
import { storageService } from '../services/storage';
import GeneralData from '../components/FormSections/GeneralData';
import PatientData from '../components/FormSections/PatientData';
import ResidenceData from '../components/FormSections/ResidenceData';
import EpidemiologicalData from '../components/FormSections/EpidemiologicalData';
import TreatmentData from '../components/FormSections/TreatmentData';
import ConclusionData from '../components/FormSections/ConclusionData';
import InvestigatorData from '../components/FormSections/InvestigatorData';
import styles from './FormPage.module.css';

const INITIAL_STATE = {
    sinanNumber: '',
    geral: {
        tipoNotificacao: 'INDIVIDUAL',
        agravo: 'ATENDIMENTO ANTIRRÁBICO HUMANO',
        cid10: 'W64',
        dataNotificacao: '',
        uf: '',
        municipio: '',
        codigoIbge: '',
        unidadeSaude: '',
        codigoUnidade: '',
        dataAtendimento: ''
    },
    paciente: {
        nome: '',
        dataNascimento: '',
        idade: '',
        tipoIdade: '',
        sexo: '',
        gestante: '',
        racaCor: '',
        escolaridade: '',
        cartaoSus: '',
        nomeMae: ''
    },
    residencia: {
        uf: '',
        municipio: '',
        codigoIbge: '',
        distrito: '',
        bairro: '',
        logradouro: '',
        codigoLogradouro: '',
        numero: '',
        complemento: '',
        geoCampo1: '',
        geoCampo2: '',
        pontoReferencia: '',
        cep: '',
        telefone: '',
        zona: '',
        pais: ''
    },
    epidemiologia: {
        ocupacao: '',
        tipoExposicao: [],
        localizacao: [],
        ferimento: '',
        tipoFerimento: [],
        dataExposicao: '',
        antecedentes: '',
        tipoAntecedente: [],
        conclusaoAntecedente: '',
        dosesAplicadas: '',
        especieAnimal: '',
        condicaoAnimal: '',
        passivelObservacao: ''
    },
    tratamento: {
        indicado: '',
        laboratorio: '',
        lote: '',
        validade: '',
        datasAplicacao: {
            dose1: '',
            dose2: '',
            dose3: '',
            dose4: '',
            dose5: ''
        }
    },
    conclusao: {
        condicaoFinalAnimal: '',
        interrupcao: '',
        motivoInterrupcao: '',
        unidadeProcurou: '',
        eventoAdverso: '',
        indicacaoSoro: '',
        pesoSoro: '',
        qtdSoro: '',
        tipoSoro: '',
        infiltracaoSoro: '',
        extensaoInfiltracao: '',
        labSoro: '',
        partidaSoro: '',
        eventoSoro: '',
        dataEncerramento: '',
        observacoes: ''
    },
    investigador: {
        municipioUnidade: '',
        codUnidade: '',
        nome: '',
        funcao: '',
        assinatura: '' // Placeholder
    }
};

const FormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState(INITIAL_STATE);
    const [activeTab, setActiveTab] = useState(0);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (id) {
            const record = storageService.getById(id);
            if (record) {
                setFormData(record);
            } else {
                alert('Ficha não encontrada!');
                navigate('/');
            }
        }
    }, [id, navigate]);

    const handleChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    // Special handler for top-level fields
    const handleRootChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const calculateAge = (dob) => {
        if (!dob) return;
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        // Update age field automatically if needed, or just display hint
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            storageService.update(id, formData);
        } else {
            storageService.create(formData);
        }
        setShowSuccess(true);
        setTimeout(() => {
            navigate('/');
        }, 1500);
    };

    const tabs = [
        { title: 'Dados Gerais', component: GeneralData },
        { title: 'Paciente', component: PatientData },
        { title: 'Residência', component: ResidenceData },
        { title: 'Epidemiologia', component: EpidemiologicalData },
        { title: 'Tratamento', component: TreatmentData },
        { title: 'Conclusão', component: ConclusionData },
        { title: 'Investigador', component: InvestigatorData },
    ];

    const ActiveComponent = tabs[activeTab].component;

    return (
        <div className={styles.formPage}>
            <div className={styles.header}>
                <button onClick={() => navigate('/')} className={styles.backBtn}>
                    <ArrowLeft size={20} />
                    Voltar
                </button>
                <h2 className={styles.title}>
                    {id ? 'Editar Ficha' : 'Nova Ficha de Investigação'}
                </h2>
                <div className={styles.actions}>
                    <button onClick={handleSubmit} className="btn btn-primary">
                        <Save size={18} />
                        Salvar Ficha
                    </button>
                </div>
            </div>

            {showSuccess && (
                <div className={styles.successMessage}>
                    <CheckCircle size={24} />
                    Ficha salva com sucesso! Redirecionando...
                </div>
            )}

            <div className={styles.container}>
                <div className={styles.sidebar}>
                    <nav className={styles.stepNav}>
                        {tabs.map((tab, index) => (
                            <button
                                key={index}
                                className={`${styles.stepBtn} ${index === activeTab ? styles.activeStep : ''}`}
                                onClick={() => setActiveTab(index)}
                            >
                                <div className={styles.stepNumber}>{index + 1}</div>
                                {tab.title}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className={styles.content}>
                    <form className={styles.formCard} onSubmit={(e) => e.preventDefault()}>
                        <h3 className={styles.sectionTitle}>{tabs[activeTab].title}</h3>

                        {/* Pass only relevant props to keep it clean */}
                        <ActiveComponent
                            data={activeTab === 0 ? formData : formData[Object.keys(formData)[activeTab]]} // General is mixed with root
                            updateData={handleChange}
                            rootData={formData} // Pass full data if needed for dependencies
                            updateRoot={handleRootChange}
                        />

                        <div className={styles.formFooter}>
                            {activeTab > 0 && (
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setActiveTab(prev => prev - 1)}
                                >
                                    Anterior
                                </button>
                            )}
                            {activeTab < tabs.length - 1 ? (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setActiveTab(prev => prev + 1)}
                                >
                                    Próximo
                                </button>
                            ) : (
                                <button
                                    className="btn btn-primary"
                                    onClick={handleSubmit}
                                >
                                    Salvar Finalizar
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default FormPage;
