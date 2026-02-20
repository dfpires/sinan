import React from 'react';

const EpidemiologicalData = ({ data, updateData }) => {

    const handleChange = (field, value) => {
        updateData('epidemiologia', field, value);
    };

    const handleCheckboxChange = (field, value) => {
        const currentValues = data?.[field] || [];
        let newValues;
        if (currentValues.includes(value)) {
            newValues = currentValues.filter(item => item !== value);
        } else {
            newValues = [...currentValues, value];
        }
        handleChange(field, newValues);
    };

    return (
        <div className="form-section">
            <h4 className="section-title">Dados Complementares do Caso (Antecedentes Epidemiológicos)</h4>

            <div className="form-group">
                <label className="form-label">31. Ocupação</label>
                <input
                    type="text"
                    className="form-control"
                    value={data?.ocupacao || ''}
                    onChange={(e) => handleChange('ocupacao', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label className="form-label">32. Tipo de Exposição ao Vírus Rábico</label>
                <div className="checkbox-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.5rem' }}>
                    {['Contato Indireto', 'Arranhadura', 'Lambedura', 'Mordedura', 'Outro'].map(option => (
                        <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input
                                type="checkbox"
                                checked={data?.tipoExposicao?.includes(option)}
                                onChange={() => handleCheckboxChange('tipoExposicao', option)}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">33. Localização</label>
                <div className="checkbox-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.5rem' }}>
                    {['Mucosa', 'Cabeça/Pescoço', 'Mãos/Pés', 'Tronco', 'Membros Superiores', 'Membros Inferiores'].map(option => (
                        <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input
                                type="checkbox"
                                checked={data?.localizacao?.includes(option)}
                                onChange={() => handleCheckboxChange('localizacao', option)}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">34. Ferimento</label>
                    <select
                        className="form-control"
                        value={data?.ferimento || ''}
                        onChange={(e) => handleChange('ferimento', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Único</option>
                        <option value="2">Múltiplo</option>
                        <option value="3">Sem ferimento</option>
                        <option value="9">Ignorado</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">35. Tipo de Ferimento</label>
                    <div className="checkbox-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.5rem' }}>
                        {['Profundo', 'Superficial', 'Dilacerante'].map(option => (
                            <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input
                                    type="checkbox"
                                    checked={data?.tipoFerimento?.includes(option)}
                                    onChange={() => handleCheckboxChange('tipoFerimento', option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">36. Data da Exposição</label>
                <input
                    type="date"
                    className="form-control"
                    value={data?.dataExposicao || ''}
                    onChange={(e) => handleChange('dataExposicao', e.target.value)}
                />
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">37. Tem Antecedentes de Tratamento Antirrábico?</label>
                    <select
                        className="form-control"
                        value={data?.antecedentes || ''}
                        onChange={(e) => handleChange('antecedentes', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sim</option>
                        <option value="2">Não</option>
                        <option value="9">Ignorado</option>
                    </select>
                    {data?.antecedentes === '1' && (
                        <div className="checkbox-group" style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem' }}>
                            {['Pré-Exposição', 'Pós-Exposição'].map(option => (
                                <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="checkbox"
                                        checked={data?.tipoAntecedente?.includes(option)}
                                        onChange={() => handleCheckboxChange('tipoAntecedente', option)}
                                    />
                                    {option}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                <div className="form-group">
                    <label className="form-label">38. Se Houve, quando foi concluído?</label>
                    <select
                        className="form-control"
                        value={data?.conclusaoAntecedente || ''}
                        onChange={(e) => handleChange('conclusaoAntecedente', e.target.value)}
                        disabled={data?.antecedentes !== '1'}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Até 90 dias</option>
                        <option value="2">Após 90 dias</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">39. Nº de Doses Aplicadas</label>
                <input
                    type="number"
                    className="form-control"
                    value={data?.dosesAplicadas || ''}
                    onChange={(e) => handleChange('dosesAplicadas', e.target.value)}
                    disabled={data?.antecedentes !== '1'}
                />
            </div>

            <div className="form-group">
                <label className="form-label">40. Espécie do Animal Agressor</label>
                <select
                    className="form-control"
                    value={data?.especieAnimal || ''}
                    onChange={(e) => handleChange('especieAnimal', e.target.value)}
                >
                    <option value="">Selecione</option>
                    <option value="1">Canina</option>
                    <option value="2">Felina</option>
                    <option value="3">Quiróptera (Morcego)</option>
                    <option value="4">Primata (Macaco)</option>
                    <option value="5">Raposa</option>
                    <option value="6">Herbívoro doméstico</option>
                    <option value="7">Outra</option>
                </select>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">41. Condição do Animal (Cão/Gato)</label>
                    <select
                        className="form-control"
                        value={data?.condicaoAnimal || ''}
                        onChange={(e) => handleChange('condicaoAnimal', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sadio</option>
                        <option value="2">Suspeito</option>
                        <option value="3">Raivoso</option>
                        <option value="4">Morto/Desaparecido</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">42. Animal Passível de Observação?</label>
                    <select
                        className="form-control"
                        value={data?.passivelObservacao || ''}
                        onChange={(e) => handleChange('passivelObservacao', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sim</option>
                        <option value="2">Não</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default EpidemiologicalData;
