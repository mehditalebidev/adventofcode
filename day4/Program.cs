using System.Diagnostics;

var fileContent = File.ReadAllLines("input.txt");
var timer = new Stopwatch();
timer.Start();
char[][] inputArray = [.. File.ReadAllLines("input.txt").Select(s => s.ToCharArray())];
int accessibleRollCounter = 0;

bool somethingWasRemoved = true;


while (somethingWasRemoved)
{
  somethingWasRemoved = false;
  for (int row = 0; row < inputArray.Length; row++)
  {
    for (int column = 0; column < inputArray.Length; column++)
    {
      int rollCounter = 0;
      if (inputArray[row][column] != '@')
        continue;
      for (int i = -1; i <= 1; i++)
      {
        for (int j = -1; j <= 1; j++)
        {
          if (row + i < inputArray.Length
              && row + i >= 0
              && column + j < inputArray.Length
              && column + j >= 0
              && (i != 0 || j != 0)
              && inputArray[row + i][column + j] == '@')
            rollCounter++;
        }
      }
      if (rollCounter < 4)
      {
        accessibleRollCounter++;
        inputArray[row][column] = 'x';
        somethingWasRemoved = true;
      }
    }
  }
}

timer.Stop();
Console.WriteLine(timer.Elapsed);
