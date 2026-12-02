#1

- `typeof nome`: `string`
- `typeof idade`: `number`
- `typeof media`: `number`
- `typeof aprovado`: `boolean`
- `typeof cidade`: `undefined`

#2

| Expressão | Resultado | Tipo |
|---|---|---|
| `"7" + 2` | `"72"` | `string` |
| `Number("7") + 2` | `9` | `number` |
| `parseInt("7.5")` | `7` | `number` |
| `Number("7.5")` | `7.5` | `number` |
| `Number("75")` | `75` | `number` |
| `typeof NaN` | `"number"` | `string` |

#3

**a)** `Não aprovado`. `7 > 7` é falso e `80 >= 75` é verdadeiro.

**b)** `media >= 7`

**c)** `Não aprovado`.

#4

| Média | Frequência | Condição A | Condição B |
|---:|---:|---|---|
| 8 | 90 | `true` | `true` |
| 8 | 60 | `false` | `true` |
| 5 | 90 | `false` | `true` |
| 5 | 60 | `false` | `false` |

Com `&&`, as duas condições precisam ser verdadeiras. Com `||`, basta uma.

#5

| Versão | Valores de `i` | Repetições | Soma final |
|---|---|---:|---:|
| Passo 1 | 1, 2, 3 e 4 | 4 | 10 |
| Passo 2 | 1 e 3 | 2 | 4 |

#6

**a)** 4, 3, 2 e 1.

**b)** 4 vezes.

**c)** 0.

**d)** O bloco não será executado.

#7

```javascript
let contador = 1;
while (contador <= 3) {
    console.log(contador);
    contador = contador + 1;
}
```

O código original repete porque o contador não é atualizado.

#8

**a)** 3, 4 e 5.

**b)** 12.

**c)** Condição: `i < 3`. Resultado: 3.

#9

**a)** 12.

**b)** `largura = 4` e `altura = 3`.

**c)** `calcularArea(5, 2)`.

**d)** `return` devolve o resultado da função.

#10

`click`, `value` e `innerText`.

```javascript
let botao = document.getElementById("mostrar");
botao.addEventListener("click", function () {
    let nome = document.getElementById("nome").value;
    document.getElementById("saida").innerText = "Boa tarde, " + nome;
});
```

`"8" + "12"` resulta em `"812"`. Para obter 20:

```javascript
let soma = Number(campo1.value) + Number(campo2.value);
```

#11

| Expressão | Resultado |
|---|---|
| `7 == 7` | `true` |
| `7 != 7` | `false` |
| `5 < 7` | `true` |
| `5 >= 7` | `false` |
| `7 <= 7` | `true` |
| `"7" == 7` | `true` |

#12

**a)** `true`.

**b)** `Acesso permitido`.

**c)** `Acesso bloqueado`.

#13

**a)** Zero.

**b)** Negativo.

**c)** Positivo.

#14

**a)** Recuperação.

**b)** Aprovado.

**c)** Reprovado.

#15

**a)** Dentro do intervalo.

**b)** Dentro do intervalo.

**c)** Dentro do intervalo.

**d)** Fora do intervalo.

#16

**a)** Frete grátis.

**b)** Frete grátis.

**c)** Frete pago.

#17

**a)**

```javascript
if (nota == 7) {
    console.log("Nota igual a 7");
} else {
    console.log("Nota diferente de 7");
}
```

**b)** Nota 5: `Nota diferente de 7`. Nota 7: `Nota igual a 7`.

#18

**a)** Par.

**b)** Ímpar.

**c)** 1.

#19

```javascript
for (let i = 1; i <= 5; i = i + 1) {
    console.log(i);
}
```

#20

```javascript
for (let i = 5; i >= 1; i = i - 1) {
    console.log(i);
}
```

#21

**a)** 3, 6, 9 e 12.

**b)** 4 vezes.

#22

| Versão | Valores exibidos | Repetições |
|---|---|---:|
| A | 1, 2 e 3 | 3 |
| B | 1, 2, 3 e 4 | 4 |

#23

```javascript
let soma = 0;
for (let i = 1; i <= 6; i = i + 1) {
    soma = soma + i;
}
console.log(soma);
```

Resultado: 21.

#24

**a)** 2, 4, 6, 8 e 10.

**b)** 5.

**c)** 10 vezes.

#25

**a)** 5, 6, 7 e 8.

**b)** 26.

**c)** 10.

#26

**a)** 2, 4, 6 e 8.

**b)** 4 vezes.

**c)** 10.

#27

**a)** 10.

**b)** 5.

**c)** O laço continuaria repetindo.

#28

```javascript
let saldo = 0;
let depositos = 0;
while (saldo < 100) {
    saldo = saldo + 30;
    depositos = depositos + 1;
    console.log(saldo);
}
console.log("Depósitos: " + depositos);
console.log("Saldo final: " + saldo);
```

Saldos: 30, 60, 90 e 120. Depósitos: 4. Saldo final: 120 reais.

#29

**a)** Nenhum número será exibido. Contador final: 10.

**b)** 3 e 4. Contador final: 5.

#30

```javascript
function mostrarNumeros() {
    let limite = Number(document.getElementById("limite").value);
    let saida = document.getElementById("saida");
    saida.innerText = "";
    if (limite >= 1 && limite <= 10) {
        for (let i = 1; i <= limite; i = i + 1) {
            saida.innerText += i + "\n";
        }
    } else {
        saida.innerText = "Limite inválido";
    }
}

document.getElementById("executar").addEventListener("click", mostrarNumeros);
```
