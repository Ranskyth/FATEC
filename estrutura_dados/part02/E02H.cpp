/*
Elaborar um programa que calcule e apresente o volume de uma caixa retangular, por meio da fórmula
VOLUME ← COMPRIMENTO * LARGURA * ALTURA.
 */

#include "E02H.h"
#include <algorithm>
#include <iostream>
#include "cstdlib"

using namespace std;



int main() {

      double altura, comprimento, largura, volume;

      cout << "Digite largura e altura de comprimento: (separados por espaço)" << endl;;
      cin >> largura >> altura >> comprimento;

      volume = comprimento * largura * altura;

      cout << "O volume da caixa retangular é: " << volume << endl;

}