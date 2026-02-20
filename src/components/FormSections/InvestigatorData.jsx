import React from 'react';

const InvestigatorData = ({ data, updateData }) => {
    const handleChange = (field, value) => {
        updateData('investigador', field, value);
    };

    return (
        <div className="form-section">
            <h4 className="section-title">Investigador</h4>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">Município/Unidade de Saúde</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.municipioUnidade || ''}
                        onChange={(e) => handleChange('municipioUnidade', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Cód. da Unid. de Saúde</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.codUnidade || ''}
                        onChange={(e) => handleChange('codUnidade', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Nome</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.nome || ''}
                    onChange={(e) => handleChange('nome', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label className="form-label">Função</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.funcao || ''}
                    onChange={(e) => handleChange('funcao', e.target.value)}
                />
            </div>

            <div className="form-group" style={{ marginTop: '2rem' }}>
                <label className="form-label">Assinatura</label>
                <div style={{
                    borderBottom: '1px solid black',
                    height: '40px',
                    width: '100%',
                    maxWidth: '400px',
                    marginTop: '20px'
                }}></div>
            </div>
        </div>
    );
};

export default InvestigatorData;
