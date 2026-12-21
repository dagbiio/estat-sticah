// === Estatística e desenho de estudos ===

function calcBayesian1() {
    const prior = parseFloat(document.getElementById('bayes_prior').value);
    const likelihood = parseFloat(document.getElementById('bayes_likelihood').value);
    if (isNaN(prior) || isNaN(likelihood)) {
        alert('Preencha ambos os campos com números entre 0 e 1.');
        return;
    }
    const posterior = (prior * likelihood) / (prior * likelihood + (1 - prior) * (1 - likelihood));
    document.getElementById('bayesian1_result').innerHTML = `Posterior probability ≈ ${posterior.toFixed(4)}`;
}

function calcBayesian2() {
    const priors = document.getElementById('bayes2_priors').value.split(',').map(parseFloat);
    const likelihoods = document.getElementById('bayes2_likelihoods').value.split(',').map(parseFloat);
    if (priors.length !== likelihoods.length || priors.length < 2) {
        alert('Insira o mesmo número de priors e likelihoods, separados por vírgula.');
        return;
    }
    const total = priors.reduce((sum, p, i) => sum + p * likelihoods[i], 0);
    const posteriors = priors.map((p, i) => (p * likelihoods[i]) / total);
    const html = posteriors.map((post, i) => `H${i+1}: ${post.toFixed(4)}`).join('<br>');
    document.getElementById('bayesian2_result').innerHTML = `Posteriors:<br>${html}`;
}

function calcChiSquare() {
    const a = parseInt(document.getElementById('chi_a').value) || 0;
    const b = parseInt(document.getElementById('chi_b').value) || 0;
    const c = parseInt(document.getElementById('chi_c').value) || 0;
    const d = parseInt(document.getElementById('chi_d').value) || 0;
    const total = a + b + c + d;
    if (total === 0) {
        alert('Insira pelo menos um valor.');
        return;
    }
    const expectedA = (a + b) * (a + c) / total;
    const expectedB = (a + b) * (b + d) / total;
    const expectedC = (c + d) * (a + c) / total;
    const expectedD = (c + d) * (b + d) / total;
    const chi2 = Math.pow(a - expectedA, 2) / expectedA +
                 Math.pow(b - expectedB, 2) / expectedB +
                 Math.pow(c - expectedC, 2) / expectedC +
                 Math.pow(d - expectedD, 2) / expectedD;
    document.getElementById('chi_result').innerHTML = `χ² ≈ ${chi2.toFixed(4)}`;
}

function calcBinomialCI() {
    const x = parseInt(document.getElementById('binomial_success').value) || 0;
    const n = parseInt(document.getElementById('binomial_total').value) || 1;
    const conf = parseFloat(document.getElementById('binomial_confidence').value) || 0.95;
    if (x > n || n <= 0) {
        alert('Valores inválidos.');
        return;
    }
    const p = x / n;
    const z = conf === 0.95 ? 1.96 : conf === 0.99 ? 2.576 : 1.96; // simplificado
    const margin = z * Math.sqrt(p * (1 - p) / n);
    const lower = Math.max(0, p - margin);
    const upper = Math.min(1, p + margin);
    document.getElementById('binomial_ci_result').innerHTML = `IC ${conf*100}%: (${lower.toFixed(4)}, ${upper.toFixed(4)})`;
}

function calcDiffPropCI() {
    const x1 = parseInt(document.getElementById('diffprop_x1').value) || 0;
    const n1 = parseInt(document.getElementById('diffprop_n1').value) || 1;
    const x2 = parseInt(document.getElementById('diffprop_x2').value) || 0;
    const n2 = parseInt(document.getElementById('diffprop_n2').value) || 1;
    const p1 = x1 / n1;
    const p2 = x2 / n2;
    const diff = p1 - p2;
    const se = Math.sqrt(p1*(1-p1)/n1 + p2*(1-p2)/n2);
    const lower = diff - 1.96 * se;
    const upper = diff + 1.96 * se;
    document.getElementById('diffprop_ci_result').innerHTML = `IC 95% para diferença: (${lower.toFixed(4)}, ${upper.toFixed(4)})`;
}

function calcRatioPropCI() {
    const x1 = parseInt(document.getElementById('ratioprop_x1').value) || 0;
    const n1 = parseInt(document.getElementById('ratioprop_n1').value) || 1;
    const x2 = parseInt(document.getElementById('ratioprop_x2').value) || 0;
    const n2 = parseInt(document.getElementById('ratioprop_n2').value) || 1;
    const rr = (x1 / n1) / (x2 / n2);
    const logRR = Math.log(rr);
    const seLog = Math.sqrt(1/x1 - 1/n1 + 1/x2 - 1/n2);
    const lower = Math.exp(logRR - 1.96 * seLog);
    const upper = Math.exp(logRR + 1.96 * seLog);
    document.getElementById('ratioprop_ci_result').innerHTML = `IC 95% para razão: (${lower.toFixed(4)}, ${upper.toFixed(4)})`;
}

function calcSurveyCI() {
    const p = parseFloat(document.getElementById('survey_prop').value) || 0;
    const n = parseInt(document.getElementById('survey_n').value) || 1;
    const N = parseInt(document.getElementById('survey_pop').value) || Infinity;
    if (p < 0 || p > 1 || n <= 0) {
        alert('Valores inválidos.');
        return;
    }
    const f = (N - n) / (N - 1);
    const se = Math.sqrt(p * (1 - p) / n) * Math.sqrt(f);
    const lower = Math.max(0, p - 1.96 * se);
    const upper = Math.min(1, p + 1.96 * se);
    document.getElementById('survey_ci_result').innerHTML = `IC 95% com correção: (${lower.toFixed(4)}, ${upper.toFixed(4)})`;
}

function calcSampleSize() {
    const p = parseFloat(document.getElementById('ss_prop').value) || 0.5;
    const e = parseFloat(document.getElementById('ss_margin').value) || 0.05;
    const conf = parseFloat(document.getElementById('ss_conf').value) || 0.95;
    const z = conf === 0.95 ? 1.96 : conf === 0.99 ? 2.576 : 1.96;
    const n = Math.ceil((z * z * p * (1 - p)) / (e * e));
    document.getElementById('ss_result').innerHTML = `Tamanho amostral necessário: ${n}`;
}

function calcSampleSizeCorrected() {
    const p = parseFloat(document.getElementById('ssc_prop').value) || 0.5;
    const e = parseFloat(document.getElementById('ssc_margin').value) || 0.05;
    const conf = parseFloat(document.getElementById('ssc_conf').value) || 0.95;
    const N = parseInt(document.getElementById('ssc_pop').value) || Infinity;
    const z = conf === 0.95 ? 1.96 : conf === 0.99 ? 2.576 : 1.96;
    const n0 = (z * z * p * (1 - p)) / (e * e);
    const n = Math.ceil(n0 / (1 + (n0 - 1) / N));
    document.getElementById('ssc_result').innerHTML = `Tamanho corrigido: ${n}`;
}

function calcKappa() {
    const aa = parseInt(document.getElementById('kappa_aa').value) || 0;
    const ab = parseInt(document.getElementById('kappa_ab').value) || 0;
    const ba = parseInt(document.getElementById('kappa_ba').value) || 0;
    const bb = parseInt(document.getElementById('kappa_bb').value) || 0;
    const total = aa + ab + ba + bb;
    if (total === 0) {
        alert('Insira valores.');
        return;
    }
    const po = (aa + bb) / total;
    const pe = ((aa + ab) * (aa + ba) + (ba + bb) * (ab + bb)) / (total * total);
    const kappa = (po - pe) / (1 - pe);
    document.getElementById('kappa_result').innerHTML = `Cohen's κ ≈ ${kappa.toFixed(4)}`;
}

// === Desempenho de testes diagnósticos ===

function calcSensitivity() {
    const vp = parseInt(document.getElementById('sens_vp').value) || 0;
    const fn = parseInt(document.getElementById('sens_fn').value) || 0;
    if (vp + fn === 0) {
        alert('VP + FN deve ser > 0.');
        return;
    }
    const sens = vp / (vp + fn);
    document.getElementById('sens_result').innerHTML = `Sensibilidade = ${sens.toFixed(4)} (${(sens*100).toFixed(2)}%)`;
}

function calcSpecificity() {
    const vn = parseInt(document.getElementById('spec_vn').value) || 0;
    const fp = parseInt(document.getElementById('spec_fp').value) || 0;
    if (vn + fp === 0) {
        alert('VN + FP deve ser > 0.');
        return;
    }
    const spec = vn / (vn + fp);
    document.getElementById('spec_result').innerHTML = `Especificidade = ${spec.toFixed(4)} (${(spec*100).toFixed(2)}%)`;
}

function calcPPV() {
    const vp = parseInt(document.getElementById('ppv_vp').value) || 0;
    const fp = parseInt(document.getElementById('ppv_fp').value) || 0;
    if (vp + fp === 0) {
        alert('VP + FP deve ser > 0.');
        return;
    }
    const ppv = vp / (vp + fp);
    document.getElementById('ppv_result').innerHTML = `PPV = ${ppv.toFixed(4)} (${(ppv*100).toFixed(2)}%)`;
}

function calcNPV() {
    const vn = parseInt(document.getElementById('npv_vn').value) || 0;
    const fn = parseInt(document.getElementById('npv_fn').value) || 0;
    if (vn + fn === 0) {
        alert('VN + FN deve ser > 0.');
        return;
    }
    const npv = vn / (vn + fn);
    document.getElementById('npv_result').innerHTML = `NPV = ${npv.toFixed(4)} (${(npv*100).toFixed(2)}%)`;
}

function calcAccuracy() {
    const vp = parseInt(document.getElementById('acc_vp').value) || 0;
    const vn = parseInt(document.getElementById('acc_vn').value) || 0;
    const fp = parseInt(document.getElementById('acc_fp').value) || 0;
    const fn = parseInt(document.getElementById('acc_fn').value) || 0;
    const total = vp + vn + fp + fn;
    if (total === 0) {
        alert('Insira pelo menos um valor.');
        return;
    }
    const acc = (vp + vn) / total;
    document.getElementById('acc_result').innerHTML = `Acurácia = ${acc.toFixed(4)} (${(acc*100).toFixed(2)}%)`;
}

function calcLRPos() {
    const vp = parseInt(document.getElementById('lrpos_vp').value) || 0;
    const fn = parseInt(document.getElementById('lrpos_fn').value) || 0;
    const fp = parseInt(document.getElementById('lrpos_fp').value) || 0;
    const vn = parseInt(document.getElementById('lrpos_vn').value) || 0;
    const sens = vp / (vp + fn);
    const spec = vn / (vn + fp);
    const lrPos = sens / (1 - spec);
    document.getElementById('lrpos_result').innerHTML = `LR+ = ${lrPos.toFixed(4)}`;
}

function calcLRNeg() {
    const vp = parseInt(document.getElementById('lrneg_vp').value) || 0;
    const fn = parseInt(document.getElementById('lrneg_fn').value) || 0;
    const fp = parseInt(document.getElementById('lrneg_fp').value) || 0;
    const vn = parseInt(document.getElementById('lrneg_vn').value) || 0;
    const sens = vp / (vp + fn);
    const spec = vn / (vn + fp);
    const lrNeg = (1 - sens) / spec;
    document.getElementById('lrneg_result').innerHTML = `LR- = ${lrNeg.toFixed(4)}`;
}

function calcPrevalence() {
    const vp = parseInt(document.getElementById('prev_vp').value) || 0;
    const fn = parseInt(document.getElementById('prev_fn').value) || 0;
    const fp = parseInt(document.getElementById('prev_fp').value) || 0;
    const vn = parseInt(document.getElementById('prev_vn').value) || 0;
    const total = vp + vn + fp + fn;
    if (total === 0) {
        alert('Insira valores.');
        return;
    }
    const prev = (vp + fn) / total;
    document.getElementById('prev_result').innerHTML = `Prevalência = ${prev.toFixed(4)} (${(prev*100).toFixed(2)}%)`;
}

function calcTPR() {
    const sens = parseFloat(document.getElementById('tpr_sens').value) || 0;
    const prev = parseFloat(document.getElementById('tpr_prev').value) || 0;
    const tpr = sens * prev;
    document.getElementById('tpr_result').innerHTML = `TPR = ${tpr.toFixed(4)}`;
}

function calcTNR() {
    const spec = parseFloat(document.getElementById('tnr_spec').value) || 0;
    const prev = parseFloat(document.getElementById('tnr_prev').value) || 0;
    const tnr = spec * (1 - prev);
    document.getElementById('tnr_result').innerHTML = `TNR = ${tnr.toFixed(4)}`;
}

function calcFPR() {
    const spec = parseFloat(document.getElementById('fpr_spec').value) || 0;
    const prev = parseFloat(document.getElementById('fpr_prev').value) || 0;
    const fpr = (1 - spec) * (1 - prev);
    document.getElementById('fpr_result').innerHTML = `FPR = ${fpr.toFixed(4)}`;
}

function calcFPR2() {
    const spec = parseFloat(document.getElementById('fpr2_spec').value) || 0;
    const prev = parseFloat(document.getElementById('fpr2_prev').value) || 0;
    const fpr = (1 - spec) * (1 - prev);
    document.getElementById('fpr2_result').innerHTML = `FPR = ${fpr.toFixed(4)}`;
}

function calcFNR() {
    const sens = parseFloat(document.getElementById('fnr_sens').value) || 0;
    const prev = parseFloat(document.getElementById('fnr_prev').value) || 0;
    const fnr = (1 - sens) * prev;
    document.getElementById('fnr_result').innerHTML = `FNR = ${fnr.toFixed(4)}`;
}

function calcFNR2() {
    const sens = parseFloat(document.getElementById('fnr2_sens').value) || 0;
    const prev = parseFloat(document.getElementById('fnr2_prev').value) || 0;
    const fnr = (1 - sens) * prev;
    document.getElementById('fnr2_result').innerHTML = `FNR = ${fnr.toFixed(4)}`;
}
// ===== FUNÇÕES DE CÓPIA E REORGANIZAÇÃO DA INTERFACE =====

function copyResult(elementId, event) {
    const element = document.getElementById(elementId);
    if (!element) return;
    const textToCopy = element.innerText || element.textContent;
    if (!textToCopy.trim()) {
        alert('Nada para copiar.');
        return;
    }
    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            const btn = event.target;
            const originalText = btn.textContent;
            btn.textContent = 'Copiado!';
            setTimeout(() => { btn.textContent = originalText; }, 2000);
        })
        .catch(err => {
            console.error('Erro ao copiar: ', err);
            alert('Não foi possível copiar. Se o site não for HTTPS, essa funcionalidade pode não estar disponível.');
        });
}

function initResultAreas() {
    document.querySelectorAll('.calculator-card').forEach(card => {
        const button = card.querySelector('button:last-of-type');
        const resultDiv = card.querySelector('.result');
        if (!button || !resultDiv) return;

        // Criar container result-area
        const resultArea = document.createElement('div');
        resultArea.className = 'result-area';

        // Inserir result-area antes do button (button e resultDiv são irmãos)
        button.parentNode.insertBefore(resultArea, button);

        // Mover button para resultArea
        resultArea.appendChild(button);

        // Criar result-output
        const resultOutput = document.createElement('div');
        resultOutput.className = 'result-output';

        // Criar span para o resultado com o mesmo id
        const resultSpan = document.createElement('span');
        resultSpan.id = resultDiv.id;
        resultSpan.className = 'result-text';

        // Botão de cópia
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = 'Copiar';
        copyBtn.onclick = (e) => copyResult(resultSpan.id, e);

        // Montar result-output
        resultOutput.appendChild(resultSpan);
        resultOutput.appendChild(copyBtn);

        // Adicionar result-output ao resultArea
        resultArea.appendChild(resultOutput);

        // Remover a div .result original
        resultDiv.remove();
    });
}

// Executar depois que o DOM estiver carregado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResultAreas);
} else {
    initResultAreas();
}
// ===== FUNÇÃO PRINCIPAL: CALCULA TODAS AS MÉTRICAS =====
function calculateAllDiagnostics() {
    // Obter valores da tabela 2×2
    const A = parseInt(document.getElementById('A').value) || 0;
    const B = parseInt(document.getElementById('B').value) || 0;
    const C = parseInt(document.getElementById('C').value) || 0;
    const D = parseInt(document.getElementById('D').value) || 0;
    
    // Cálculos básicos
    const sens = A / (A + C);
    const spec = D / (B + D);
    const acc = (A + D) / (A + B + C + D);
    const vpp = A / (A + B);
    const vpn = D / (C + D);
    const lrPlus = sens / (1 - spec);
    const lrMinus = (1 - sens) / spec;
    
    // Exibir os valores (com 4 casas decimais)
    document.getElementById('sens-value').textContent = sens.toFixed(4);
    document.getElementById('spec-value').textContent = spec.toFixed(4);
    document.getElementById('acc-value').textContent = acc.toFixed(4);
    document.getElementById('vpp-value').textContent = vpp.toFixed(4);
    document.getElementById('vpn-value').textContent = vpn.toFixed(4);
    document.getElementById('lr-plus-value').textContent = lrPlus.toFixed(4);
    document.getElementById('lr-minus-value').textContent = lrMinus.toFixed(4);
    
    // Gerar interpretações (opcional)
    document.getElementById('sens-interpret').textContent = 
        sens >= 0.9 ? 'Excelente para descartar a doença (alta sensibilidade).' :
        sens >= 0.7 ? 'Boa capacidade de detectar doentes.' :
        'Moderada/baixa capacidade de detectar doentes.';
    
    document.getElementById('spec-interpret').textContent = 
        spec >= 0.9 ? 'Excelente para confirmar a doença (alta especificidade).' :
        spec >= 0.7 ? 'Boa capacidade de excluir não doentes.' :
        'Moderada/baixa capacidade de excluir não doentes.';
    
    document.getElementById('acc-interpret').textContent = 
        `O teste acerta ${(acc*100).toFixed(1)}% de todos os casos.`;
    
    document.getElementById('vpp-interpret').textContent = 
        `Probabilidade de doença dado teste positivo: ${(vpp*100).toFixed(1)}%.`;
    
    document.getElementById('vpn-interpret').textContent = 
        `Probabilidade de não doença dado teste negativo: ${(vpn*100).toFixed(1)}%.`;
    
    document.getElementById('lr-plus-interpret').textContent = 
        lrPlus > 10 ? 'Grande aumento na probabilidade pós‑teste.' :
        lrPlus > 5 ? 'Aumento moderado na probabilidade pós‑teste.' :
        lrPlus > 2 ? 'Pequeno aumento na probabilidade pós‑teste.' :
        'Aumento trivial na probabilidade pós‑teste.';
    
    document.getElementById('lr-minus-interpret').textContent = 
        lrMinus < 0.1 ? 'Grande diminuição na probabilidade pós‑teste.' :
        lrMinus < 0.2 ? 'Diminuição moderada na probabilidade pós‑teste.' :
        lrMinus < 0.5 ? 'Pequena diminuição na probabilidade pós‑teste.' :
        'Diminuição trivial na probabilidade pós‑teste.';
    
    // Criar texto completo para cópia
    const fullText = `TESTES DIAGNÓSTICOS
A=${A}, B=${B}, C=${C}, D=${D}
Sensibilidade: ${sens.toFixed(4)}
Especificidade: ${spec.toFixed(4)}
Acurácia: ${acc.toFixed(4)}
VPP: ${vpp.toFixed(4)}
VPN: ${vpn.toFixed(4)}
LR+: ${lrPlus.toFixed(4)}
LR-: ${lrMinus.toFixed(4)}`;
    
    document.getElementById('full-results-text').textContent = fullText;
    
    // Mostrar o painel de resultados
    document.getElementById('diagnostic-results').style.display = 'block';
}

// ===== FUNÇÃO PARA COPIAR TODOS OS RESULTADOS =====
function copyAllDiagnosticResults() {
    const text = document.getElementById('full-results-text').textContent;
    navigator.clipboard.writeText(text)
        .then(() => {
            const btn = document.querySelector('.copy-btn');
            const original = btn.textContent;
            btn.textContent = 'Copiado!';
            setTimeout(() => { btn.textContent = original; }, 2000);
        })
        .catch(err => {
            console.error('Erro ao copiar:', err);
            alert('Não foi possível copiar.');
        });
}

// ===== CALCULAR AUTOMATICAMENTE AO ALTERAR OS INPUTS (OPCIONAL) =====
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('#A, #B, #C, #D');
    inputs.forEach(input => {
        input.addEventListener('input', calculateAllDiagnostics);
    });
});
