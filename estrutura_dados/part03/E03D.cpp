/*
Ler 15 elementos de uma matriz tipo vetor. Construir uma matriz B de mesmo tipo, observando a
seguintes lei de formação: Todo elemento de B deverá ser o quadrado do elemento de A
correspondente. Apresentar as matrizes A e B.
*/

#include "E03D.h"
#include <iostream>
#include <cmath>
#include <cstdlib>

using namespace std;

int const n = 15;

int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    double a[n], b[n];

    for (int i = 0; i < n; i++) {
        a[i] = i;
        b[i] = pow(a[i], 2);
    }

    for (int i = 0; i < n; i++) {
        cout << a[i] << " - " << b[i] << endl;
    }

}