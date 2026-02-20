import React from 'react';

const GeneralData = ({ data, updateData, updateRoot }) => {
    // data is the entire formData object here because of how we passed it in FormPage
    const { general } = data; // Actually, wait. In FormPage I passed 'formData' for tab 0.
    // So 'data' is the WHOLE state.
    // Structure: data.sinanNumber (root), data.geral (nested)

    const handleGeralChange = (field, value) => {
        updateData('geral', field, value);
    };

    return (
        <div className="form-section">
            <div className="form-group">
                <label className="form-label">Número SINAN</label>
                <input
                    type="text"
                    className="form-control"
                    value={data.sinanNumber || ''}
                    onChange={(e) => updateRoot('sinanNumber', e.target.value)}
                    placeholder="Digite o número da notificação"
                />
            </div>

            <h4 className="section-title">Dados Gerais</h4>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">1. Tipo de Notificação</label>
                    <input type="text" className="form-control" value="INDIVIDUAL" disabled />
                </div>

                <div className="form-group">
                    <label className="form-label">2. Agravo/Doença</label>
                    <input type="text" className="form-control" value="ATENDIMENTO ANTIRRÁBICO HUMANO" disabled />
                </div>

                <div className="form-group">
                    <label className="form-label">Código CID10</label>
                    <input type="text" className="form-control" value="W64" disabled />
                </div>

                <div className="form-group">
                    <label className="form-label">3. Data da Notificação</label>
                    <input
                        type="date"
                        className="form-control"
                        value={data.geral?.dataNotificacao || ''}
                        onChange={(e) => handleGeralChange('dataNotificacao', e.target.value)}
                    />
                </div>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">4. UF</label>
                    <select
                        className="form-control"
                        value={data.geral?.uf || ''}
                        onChange={(e) => handleGeralChange('uf', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="AC">AC</option><option value="AL">AL</option><option value="AP">AP</option>
                        <option value="AM">AM</option><option value="BA">BA</option><option value="CE">CE</option>
                        <option value="DF">DF</option><option value="ES">ES</option><option value="GO">GO</option>
                        <option value="MA">MA</option><option value="MT">MT</option><option value="MS">MS</option>
                        <option value="MG">MG</option><option value="PA">PA</option><option value="PB">PB</option>
                        <option value="PR">PR</option><option value="PE">PE</option><option value="PI">PI</option>
                        <option value="RJ">RJ</option><option value="RN">RN</option><option value="RS">RS</option>
                        <option value="RO">RO</option><option value="RR">RR</option><option value="SC">SC</option>
                        <option value="SP">SP</option><option value="SE">SE</option><option value="TO">TO</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">5. Município de Notificação</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.geral?.municipio || ''}
                        onChange={(e) => handleGeralChange('municipio', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Código IBGE</label>
                <input
                    type="text"
                    className="form-control"
                    value={data.geral?.codigoIbge || ''}
                    onChange={(e) => handleGeralChange('codigoIbge', e.target.value)}
                />
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">6. Unidade de Saúde (ou outra unidade notificadora)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.geral?.unidadeSaude || ''}
                        onChange={(e) => handleGeralChange('unidadeSaude', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Código da Unidade</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.geral?.codigoUnidade || ''}
                        onChange={(e) => handleGeralChange('codigoUnidade', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">7. Data do Atendimento</label>
                <input
                    type="date"
                    className="form-control"
                    value={data.geral?.dataAtendimento || ''}
                    onChange={(e) => handleGeralChange('dataAtendimento', e.target.value)}
                />
            </div>
        </div>
    );
};

export default GeneralData;
