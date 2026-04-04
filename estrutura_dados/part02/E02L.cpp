/*
Elaborar um programa que efetue a leitura de três valores (A, B e C) e apresente como resultado final à
soma dos quadrados dos três valores lidos.
*/

#include "E02L.h"
#include <algorithm>
#include <iostream>
#include <cmath>
#include "cstdlib"

using namespace std;



int main() {

    double a, b, c, result;

    cout << "Digite o valor de A, B e C: " << endl;
    cin >> a >> b >> c;

    cout << "Resultado = " << pow(a,2)+pow(b,2)+pow(c,2) << endl;

}