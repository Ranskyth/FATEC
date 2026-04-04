/*
Ler duas matrizes A e B do tipo vetor com 15 elementos cada. Construir uma matriz C, sendo esta a
junção das duas outras matrizes. Desta forma, C deverá ter o dobro de elementos, ou seja, 30.
Apresentar a matriz C.
*/

#include "E03E.h"
#include <iostream>
#include <cstdlib>

using namespace std;

int const n = 15;


int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    // kkkkkk 2*n, só porque sim
    double a[n], b[n], c[2 * n];

    // Preenchendo A e B (exemplo)
    for (int i = 0; i < n; i++) {
        // + 1 porque não quero o 0

        a[i] = i + 1;
        b[i] = i + 16;
    }

    // Copiando A para C
    for (int i = 0; i < n; i++) {
        c[i] = a[i];
    }

    // Copiando B para C
    for (int i = 0; i < n; i++) {
        c[i + n] = b[i];
    }

    // Mostrando C
    for (int i = 0; i < 2 * n; i++) {
        cout << c[i] << endl;
    }
}