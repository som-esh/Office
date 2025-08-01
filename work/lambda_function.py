import boto3
ssm = boto3.client('ssm')
response = ssm.send_command(
	InstanceIds=['i-xxxxxxxxxxxxxxxxx'],
	DocumentName='AWS-RunShellScript',
	Parameters={'commands': ['bash /home/ubuntu/myscript.sh']}
	)
