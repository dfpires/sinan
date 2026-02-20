import React from 'react';

const ConclusionData = ({ data, updateData }) => {
    const handleChange = (field, value) => {
        updateData('conclusao', field, value);
    };

    return (
        <div className="form-section">
            <h4 className="section-title">Conclusão e Eventos</h4>

            <div className="form-group">
                <label className="form-label">48. Condição Final do Animal (pós observação)</label>
                <select
                    className="form-control"
                    value={data?.condicaoFinalAnimal || ''}
                    onChange={(e) => handleChange('condicaoFinalAnimal', e.target.value)}
                >
                    <option value="">Selecione</option>
                    <option value="1">Negativo para Raiva (Clínica)</option>
                    <option value="2">Negativo para Raiva (Laboratório)</option>
                    <option value="3">Positivo para Raiva (Clínica)</option>
                    <option value="4">Positivo para Raiva (Laboratório)</option>
                    <option value="5">Morto/Sacrificado/Sem Diagnóstico</option>
                    <option value="9">Ignorado</option>
                </select>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">49. Houve Interrupção?</label>
                    <select
                        className="form-control"
                        value={data?.interrupcao || ''}
                        onChange={(e) => handleChange('interrupcao', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sim</option>
                        <option value="2">Não</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">50. Motivo da Interrupção</label>
                    <select
                        className="form-control"
                        value={data?.motivoInterrupcao || ''}
                        onChange={(e) => handleChange('motivoInterrupcao', e.target.value)}
                        disabled={data?.interrupcao !== '1'}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Indicação da Unidade</option>
                        <option value="2">Abandono</option>
                        <option value="3">Transferência</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">51. Se Abandono, Unidade Procurou?</label>
                <select
                    className="form-control"
                    value={data?.unidadeProcurou || ''}
                    onChange={(e) => handleChange('unidadeProcurou', e.target.value)}
                    disabled={data?.motivoInterrupcao !== '2'}
                >
                    <option value="">Selecione</option>
                    <option value="1">Sim</option>
                    <option value="2">Não</option>
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">52. Evento Adverso à Vacina?</label>
                <select
                    className="form-control"
                    value={data?.eventoAdverso || ''}
                    onChange={(e) => handleChange('eventoAdverso', e.target.value)}
                >
                    <option value="">Selecione</option>
                    <option value="1">Sim</option>
                    <option value="2">Não</option>
                    <option value="9">Ignorado</option>
                </select>
            </div>

            <h5 style={{ marginTop: '1.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Dados do Soro Antirrábico</h5>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">53. Indicação?</label>
                    <select
                        className="form-control"
                        value={data?.indicacaoSoro || ''}
                        onChange={(e) => handleChange('indicacaoSoro', e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sim</option>
                        <option value="2">Não</option>
                        <option value="9">Ignorado</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">54. Peso (Kg)</label>
                    <input
                        type="number"
                        className="form-control"
                        value={data?.pesoSoro || ''}
                        onChange={(e) => handleChange('pesoSoro', e.target.value)}
                        disabled={data?.indicacaoSoro !== '1'}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">55. Qtd. (ml)</label>
                    <input
                        type="number"
                        className="form-control"
                        value={data?.qtdSoro || ''}
                        onChange={(e) => handleChange('qtdSoro', e.target.value)}
                        disabled={data?.indicacaoSoro !== '1'}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Tipo de Soro</label>
                <select
                    className="form-control"
                    value={data?.tipoSoro || ''}
                    onChange={(e) => handleChange('tipoSoro', e.target.value)}
                    disabled={data?.indicacaoSoro !== '1'}
                >
                    <option value="">Selecione</option>
                    <option value="1">Heterólogo</option>
                    <option value="2">Homólogo</option>
                </select>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">56. Infiltração no local?</label>
                    <select
                        className="form-control"
                        value={data?.infiltracaoSoro || ''}
                        onChange={(e) => handleChange('infiltracaoSoro', e.target.value)}
                        disabled={data?.indicacaoSoro !== '1'}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sim</option>
                        <option value="2">Não</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Extensão</label>
                    <select
                        className="form-control"
                        value={data?.extensaoInfiltracao || ''}
                        onChange={(e) => handleChange('extensaoInfiltracao', e.target.value)}
                        disabled={data?.infiltracaoSoro !== '1'}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Total</option>
                        <option value="2">Parcial</option>
                    </select>
                </div>
            </div>

            <div className="row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label className="form-label">57. Laboratório do Soro</label>
                    <select
                        className="form-control"
                        value={data?.labSoro || ''}
                        onChange={(e) => handleChange('labSoro', e.target.value)}
                        disabled={data?.indicacaoSoro !== '1'}
                    >
                        <option value="">Selecione</option>
                        <option value="1">Instituto Butantan</option>
                        <option value="2">Instituto Vital Brasil</option>
                        <option value="3">Aventis Pasteur</option>
                        <option value="4">Outro</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">58. Nº da Partida</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data?.partidaSoro || ''}
                        onChange={(e) => handleChange('partidaSoro', e.target.value)}
                        disabled={data?.indicacaoSoro !== '1'}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">59. Evento Adverso ao Soro?</label>
                <select
                    className="form-control"
                    value={data?.eventoSoro || ''}
                    onChange={(e) => handleChange('eventoSoro', e.target.value)}
                    disabled={data?.indicacaoSoro !== '1'}
                >
                    <option value="">Selecione</option>
                    <option value="1">Sim</option>
                    <option value="2">Não</option>
                    <option value="9">Ignorado</option>
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">60. Data do Encerramento do Caso</label>
                <input
                    type="date"
                    className="form-control"
                    value={data?.dataEncerramento || ''}
                    onChange={(e) => handleChange('dataEncerramento', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label className="form-label">Observações</label>
                <textarea
                    className="form-control"
                    rows="4"
                    value={data?.observacoes || ''}
                    onChange={(e) => handleChange('observacoes', e.target.value)}
                />
            </div>
        </div>
    );
};

export default ConclusionData;
