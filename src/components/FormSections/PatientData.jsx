import React from 'react';

const PatientData = ({ data, updateData }) => {
    // data here is formData.paciente

    const handleChange = (field, value) => {
        updateData('paciente', field, value);
    };

    return (
        <div className="form-section">
            <div className="form-group">
                <label className="form-label">8. Nome do Paciente</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.nome || ''}
                    onChange={(e) => handleChange('nome', e.target.value)}
                />
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">9. Data de Nascimento</label>
                    <input
                        type="date"
                        className="form-control"
                        value={data?.dataNascimento || ''}
                        onChange={(e) => handleChange('dataNascimento', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">10. Idade</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="number"
                            className="form-control"
                            value={data?.idade || ''}
                            onChange={(e) => handleChange('idade', e.target.value)}
                            placeholder="Valor"
                        />
                        <select
                            className="form-control"
                            value={data?.tipoIdade || ''}
                            onChange={(e) => handleChange('tipoIdade', e.target.value)}
                        >
                            <option value="">Unid.</option>
                            <option value="1">Hora</option>
                            <option value="2">Dia</option>
                            <option value="3">Mês</option>
                            <option value="4">Ano</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">11. Sexo</label>
                    <select
                        className="form-control"
                        value={data?.sexo || ''}
                        onChange={(e) => handleChange('sexo', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="M">Masculino</option>
                        <option value="F">Feminino</option>
                        <option value="I">Ignorado</option>
                    </select>
                </div>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">12. Gestante</label>
                    <select
                        className="form-control"
                        value={data?.gestante || ''}
                        onChange={(e) => handleChange('gestante', e.target.value)}
                        disabled={data?.sexo === 'M'}
                    >
                        <option value="">Selecione</option>
                        <option value="1">1º Trimestre</option>
                        <option value="2">2º Trimestre</option>
                        <option value="3">3º Trimestre</option>
                        <option value="4">Idade gest. ignorada</option>
                        <option value="5">Não</option>
                        <option value="6">Não se aplica</option>
                        <option value="9">Ignorado</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">13. Raça/Cor</label>
                    <select
                        className="form-control"
                        value={data?.racaCor || ''}
                        onChange={(e) => handleChange('racaCor', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Branca</option>
                        <option value="2">Preta</option>
                        <option value="3">Amarela</option>
                        <option value="4">Parda</option>
                        <option value="5">Indígena</option>
                        <option value="9">Ignorado</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">14. Escolaridade</label>
                <select
                    className="form-control"
                    value={data?.escolaridade || ''}
                    onChange={(e) => handleChange('escolaridade', e.target.value)}
                >
                    <option value="">Selecione</option>
                    <option value="0">Analfabeto</option>
                    <option value="1">1ª a 4ª série incompleta do EF</option>
                    <option value="2">4ª série completa do EF</option>
                    <option value="3">5ª à 8ª série incompleta do EF</option>
                    <option value="4">Ensino fundamental completo</option>
                    <option value="5">Ensino médio incompleto</option>
                    <option value="6">Ensino médio completo</option>
                    <option value="7">Educação superior incompleta</option>
                    <option value="8">Educação superior completa</option>
                    <option value="9">Ignorado</option>
                    <option value="10">Não se aplica</option>
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">15. Número do Cartão SUS</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.cartaoSus || ''}
                    onChange={(e) => handleChange('cartaoSus', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label className="form-label">16. Nome da Mãe</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.nomeMae || ''}
                    onChange={(e) => handleChange('nomeMae', e.target.value)}
                />
            </div>
        </div>
    );
};

export default PatientData;
