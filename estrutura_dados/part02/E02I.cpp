/*
Ler dois inteiros (variáveis A e B) e imprimir o resultado do quadrado da diferença do primeiro valor pelo
segundo.
*/

#include "E02I.h"
#include <algorithm>
#include <cmath>
#include <iostream>
#include <math.h>

#include "cstdlib"

using namespace std;

int main() {

    double a, b, result;

    cout << "Digite o valor de A e B:";
    cin >> a >> b;

    result = (pow(a, 2)) - (pow(b, 2));

    cout << result << endl;

}