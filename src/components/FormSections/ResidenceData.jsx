import React from 'react';

const ResidenceData = ({ data, updateData }) => {
    const handleChange = (field, value) => {
        updateData('residencia', field, value);
    };

    return (
        <div className="form-section">
            <h4 className="section-title">Dados de Residência</h4>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">17. UF</label>
                    <select
                        className="form-control"
                        value={data?.uf || ''}
                        onChange={(e) => handleChange('uf', e.target.value)}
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
                    <label className="form-label">18. Município de Residência</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.municipio || ''}
                        onChange={(e) => handleChange('municipio', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Código IBGE</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.codigoIbge || ''}
                    onChange={(e) => handleChange('codigoIbge', e.target.value)}
                />
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">19. Distrito</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.distrito || ''}
                        onChange={(e) => handleChange('distrito', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">20. Bairro</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.bairro || ''}
                        onChange={(e) => handleChange('bairro', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">21. Logradouro (rua, avenida...)</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.logradouro || ''}
                    onChange={(e) => handleChange('logradouro', e.target.value)}
                />
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">Código Logradouro</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.codigoLogradouro || ''}
                        onChange={(e) => handleChange('codigoLogradouro', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">22. Número</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.numero || ''}
                        onChange={(e) => handleChange('numero', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">23. Complemento</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.complemento || ''}
                        onChange={(e) => handleChange('complemento', e.target.value)}
                    />
                </div>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">24. Geo campo 1</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.geoCampo1 || ''}
                        onChange={(e) => handleChange('geoCampo1', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">25. Geo campo 2</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.geoCampo2 || ''}
                        onChange={(e) => handleChange('geoCampo2', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">26. Ponto de Referência</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.pontoReferencia || ''}
                    onChange={(e) => handleChange('pontoReferencia', e.target.value)}
                />
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">27. CEP</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.cep || ''}
                        onChange={(e) => handleChange('cep', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">28. (DDD) Telefone</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.telefone || ''}
                        onChange={(e) => handleChange('telefone', e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">29. Zona</label>
                    <select
                        className="form-control"
                        value={data?.zona || ''}
                        onChange={(e) => handleChange('zona', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Urbana</option>
                        <option value="2">Rural</option>
                        <option value="3">Periurbana</option>
                        <option value="9">Ignorado</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">30. País (se residente fora do Brasil)</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.pais || ''}
                    onChange={(e) => handleChange('pais', e.target.value)}
                />
            </div>
        </div>
    );
};

export default ResidenceData;
