import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, FileText } from 'lucide-react';
import { storageService } from '../services/storage';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const [records, setRecords] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setRecords(storageService.getAll());
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Tem certeza que deseja excluir esta ficha?')) {
            storageService.delete(id);
            setRecords(storageService.getAll());
        }
    };

    const filteredRecords = records.filter(record =>
        record.paciente?.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.sinanNumber?.includes(searchTerm)
    );

    return (
        <div className={styles.dashboard}>
            <div className={styles.header}>
                <div>
                    <h2 className={styles.title}>Fichas de Investigação</h2>
                    <p className={styles.subtitle}>Gerencie os atendimentos antirrábicos registrados</p>
                </div>
                <Link to="/new" className="btn btn-primary">
                    <Plus size={18} />
                    Nova Ficha
                </Link>
            </div>

            <div className={styles.searchBar}>
                <div className={styles.inputWrapper}>
                    <Search className={styles.searchIcon} size={20} />
                    <input
                        type="text"
                        placeholder="Buscar por nome do paciente ou número SINAN..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {records.length === 0 ? (
                <div className={styles.emptyState}>
                    <FileText size={48} className={styles.emptyIcon} />
                    <h3>Nenhuma ficha registrada</h3>
                    <p>Comece adicionando uma nova ficha de atendimento.</p>
                    <Link to="/new" className="btn btn-primary">
                        Criar Ficha
                    </Link>
                </div>
            ) : (
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Data Atendimento</th>
                                <th>Nº SINAN</th>
                                <th>Paciente</th>
                                <th>Município</th>
                                <th>Exposição</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRecords.map(record => (
                                <tr key={record.id}>
                                    <td>{record.geral?.dataAtendimento || '-'}</td>
                                    <td>{record.sinanNumber || '-'}</td>
                                    <td className={styles.patientName}>{record.paciente?.nome || 'Não informado'}</td>
                                    <td>{record.geral?.municipio || '-'}</td>
                                    <td>
                                        <span className={styles.tag}>
                                            {record.epidemiologia?.tipoExposicao || 'Não informado'}
                                        </span>
                                    </td>
                                    <td className={styles.actions}>
                                        <Link to={`/edit/${record.id}`} className={styles.actionBtn} title="Editar">
                                            <Edit2 size={18} />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(record.id)}
                                            className={`${styles.actionBtn} ${styles.delete}`}
                                            title="Excluir"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
