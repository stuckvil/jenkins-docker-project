pipeline {
    agent any

    stages {
        stage('Build Docker Image') {
            staps {
                sh 'docker build -t jenkins-nodejs-app .'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 3000:3000 ---name node-app jenkins-nodejs-app || true'
            }
        }
     }
 } 
           
   

      
