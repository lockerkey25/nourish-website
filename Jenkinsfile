pipeline {
    agent any

    environment {
        IMAGE_NAME = "nourish-website:local"
        HELM_RELEASE = "nourish"
        CHART_DIR = "/home/ubuntu/projects/nourish/nourish-chart"
        VALUES_SECRETS = "/home/ubuntu/projects/nourish/nourish-chart/values-secrets.yaml"
        KUBECONFIG = "/etc/rancher/k3s/k3s.yaml"
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Docker build') {
            // The Dockerfile itself runs npm ci + npm run build in its build stage, so there's
            // no separate local build step here - just build the image.
            steps {
                sh "docker build -t ${IMAGE_NAME} ."
            }
        }

        stage('Import into k3s') {
            steps {
                sh "docker save ${IMAGE_NAME} | k3s ctr images import -"
            }
        }

        stage('Deploy (helm upgrade)') {
            steps {
                sh """
                    helm upgrade ${HELM_RELEASE} ${CHART_DIR} \
                      -f ${VALUES_SECRETS} \
                      --wait --timeout 180s
                """
            }
        }

        stage('Verify') {
            steps {
                sh '''
                    sleep 5
                    curl -sfo /dev/null -w "website: %{http_code}\\n" https://yiyi-cloud.duckdns.org/
                    curl -sfo /dev/null -w "apk download: %{http_code}\\n" https://yiyi-cloud.duckdns.org/download/app.apk
                '''
            }
        }
    }

    post {
        failure {
            echo 'Build or deploy failed - k3s still runs the previously deployed revision.'
        }
    }
}
