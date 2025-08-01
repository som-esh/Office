import pandas as pd

# Read the text file
with open('lambda.txt', 'r') as file:
    lines = file.readlines()

# Split the text into columns
data = [line.split(' ') for line in lines]

# Create a DataFrame
df = pd.DataFrame(data, columns=['Function Name', 'Runtime'])

# Write the DataFrame to an Excel file
df.to_excel('output.xlsx', index=False)

print("Data has been written to output.xlsx")
