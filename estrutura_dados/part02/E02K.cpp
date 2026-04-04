/*
Elaborar um programa que efetue a apresentação do valor da conversão em dólar de um valor lido em
real. O programa deve solicitar o valor da cotação do dólar e também a quantidade de reais disponível
com o usuário, para que seja apresentado o valor em moeda americana.
*/

#include "E02K.h"
#include <algorithm>
#include <cmath>
#include <iostream>
#include "cstdlib"

using namespace std;



int main() {

    double contacao, dolar, conversao;

    cout << "Qual a cotação do dólar ? e qual valor para a conversão ?";
    cin >> contacao >> dolar;

    conversao = dolar * contacao;

    cout << "Valor de conversao: " << conversao << endl;

}