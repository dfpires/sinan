import React from 'react';

const TreatmentData = ({ data, updateData }) => {
    const handleChange = (field, value) => {
        updateData('tratamento', field, value);
    };

    const handleDateChange = (dose, value) => {
        updateData('tratamento', 'datasAplicacao', {
            ...data?.datasAplicacao,
            [dose]: value
        });
    };

    return (
        <div className="form-section">
            <h4 className="section-title">Tratamento Atual</h4>

            <div className="form-group">
                <label className="form-label">43. Tratamento Indicado</label>
                <select
                    className="form-control"
                    value={data?.indicado || ''}
                    onChange={(e) => handleChange('indicado', e.target.value)}
                >
                    <option value="">Selecione</option>
                    <option value="1">Pré Exposição</option>
                    <option value="2">Dispensa de Tratamento</option>
                    <option value="3">Observação do animal (se cão ou gato)</option>
                    <option value="4">Observação + Vacina</option>
                    <option value="5">Vacina</option>
                    <option value="6">Soro + Vacina</option>
                    <option value="7">Esquema de Reexposição</option>
                </select>
            </div>

            <h5 style={{ marginTop: '1.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Dados da Vacina</h5>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">44. Laboratório Produtor</label>
                    <select
                        className="form-control"
                        value={data?.laboratorio || ''}
                        onChange={(e) => handleChange('laboratorio', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Instituto Butantan</option>
                        <option value="2">Instituto Vital Brasil</option>
                        <option value="3">Aventis Pasteur</option>
                        <option value="4">Outro</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">45. Número do Lote</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.lote || ''}
                        onChange={(e) => handleChange('lote', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">46. Data do Vencimento</label>
                <input
                    type="date"
                    className="form-control"
                    value={data?.validade || ''}
                    onChange={(e) => handleChange('validade', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>47. Datas das Aplicações da Vacina</label>
                <div className="row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                    {[1, 2, 3, 4, 5].map(dose => (
                        <div key={dose} className="form-group">
                            <label className="form-label" style={{ fontSize: '0.8rem' }}>{dose}ª dose</label>
                            <input
                                type="date"
                                className="form-control"
                                value={data?.datasAplicacao?.[`dose${dose}`] || ''}
                                onChange={(e) => handleDateChange(`dose${dose}`, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TreatmentData;
